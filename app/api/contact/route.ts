import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { handleContactSubmission } from "@/lib/email";

// ─── Rate limiting (in-memory; use Redis/Upstash in production) ──────────────
const rateLimitMap = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT    = 5;   // requests
const WINDOW_MS     = 15 * 60 * 1000; // 15 minutes
const CLEANUP_INTERVAL_MS = 30 * 60 * 1000; // 30 minutes
let lastCleanup = 0;

function cleanupExpired(now: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  for (const [key, val] of rateLimitMap.entries()) {
    if (now > val.reset) rateLimitMap.delete(key);
  }
}

function checkRateLimit(ip: string): boolean {
  const now    = Date.now();
  cleanupExpired(now);
  const record = rateLimitMap.get(ip);

  if (!record || now > record.reset) {
    rateLimitMap.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (record.count >= RATE_LIMIT) return false;
  record.count++;
  return true;
}

// ─── Validation ──────────────────────────────────────────────────────────────
const contactSchema = z.object({
  name:    z.string().min(2).max(100).trim(),
  email:   z.string().email().max(255).toLowerCase().trim(),
  company: z.string().max(200).optional().default(""),
  phone:   z.string().max(30).optional().default(""),
  service: z.string().min(1).max(100),
  urgency: z.enum(["normal", "urgent", "critical"]).default("normal"),
  message: z.string().min(20).max(5000).trim(),
  consent: z.boolean().refine((v) => v === true, "Consent is required"),
});

// Honeypot field — bots fill this; humans don't
const withHoneypot = contactSchema.extend({
  website: z.string().max(0, "Bot detected").optional(),
});

// ─── Handler ─────────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // Extract IP for rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  // Rate limit check
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in 15 minutes." },
      { status: 429, headers: { "Retry-After": "900" } }
    );
  }

  // Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Validate (includes honeypot)
  const parsed = withHoneypot.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    // Honeypot triggered — return 200 to confuse bots, but don't send email
    if (fieldErrors.website) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json(
      { error: "Validation failed", details: fieldErrors },
      { status: 422 }
    );
  }

  const { website, ...data } = parsed.data;
  void website;

  // Send emails
  try {
    const sent = await handleContactSubmission(data);
    if (!sent) throw new Error("Email delivery failed");

    return NextResponse.json(
      { success: true, message: "Your message has been received. We'll be in touch shortly." },
      { status: 200 }
    );
  } catch (err) {
    console.error("[Contact API] Email error:", err);
    // Don't expose internal errors to client
    return NextResponse.json(
      { error: "We encountered an issue sending your message. Please email us directly." },
      { status: 500 }
    );
  }
}

// Disallow non-POST methods
export function GET()    { return NextResponse.json({ error: "Method not allowed" }, { status: 405 }); }
export function PUT()    { return NextResponse.json({ error: "Method not allowed" }, { status: 405 }); }
export function DELETE() { return NextResponse.json({ error: "Method not allowed" }, { status: 405 }); }
