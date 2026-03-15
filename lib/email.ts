import { Resend } from "resend";

const FROM    = process.env.EMAIL_FROM    || "Meridian Crest Group <contact@meridiancrestgroup.com>";
const TO_LEAD = process.env.EMAIL_TO_LEADS || "leads@meridiancrestgroup.com";

function getResendClient() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not configured");
  return new Resend(key);
}

// ─── Types ──────────────────────────────────────────────────────────────────
export interface ContactFormData {
  name:       string;
  email:      string;
  company?:   string;
  phone?:     string;
  service?:   string;
  message:    string;
  urgency?:   "normal" | "urgent" | "critical";
}

// ─── Email Templates ─────────────────────────────────────────────────────────
function leadNotificationHtml(data: ContactFormData): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Lead</title></head>
<body style="font-family:'Exo 2',Arial,sans-serif;background:#070B18;color:#F2F4FF;padding:40px 20px;">
  <div style="max-width:600px;margin:0 auto;background:#0D1530;border:1px solid rgba(212,168,67,0.2);border-radius:4px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#9A6E2A,#D4A843);padding:24px 28px;">
      <h1 style="font-family:Georgia,serif;color:#060A15;font-size:22px;margin:0;">New Lead — Meridian Crest Group</h1>
    </div>
    <div style="padding:28px;">
      <table style="width:100%;border-collapse:collapse;">
        ${row("Name",    data.name)}
        ${row("Email",   `<a href="mailto:${data.email}" style="color:#D4A843;">${data.email}</a>`)}
        ${row("Company", data.company || "—")}
        ${row("Phone",   data.phone   || "—")}
        ${row("Service", data.service || "General Inquiry")}
        ${row("Urgency", (data.urgency || "normal").toUpperCase())}
      </table>
      <div style="margin-top:20px;padding:16px;background:#070B18;border-left:3px solid #D4A843;border-radius:2px;">
        <p style="font-size:13px;color:#7A8EAA;margin:0 0 6px;">Message:</p>
        <p style="font-size:14px;line-height:1.7;margin:0;">${data.message.replace(/\n/g, "<br/>")}</p>
      </div>
      <p style="font-size:11px;color:#4A5A72;margin-top:24px;">
        Received ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })} ET
      </p>
    </div>
  </div>
</body>
</html>`;
}

function row(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:8px 0;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#7A8EAA;width:120px;">${label}</td>
      <td style="padding:8px 0;font-size:14px;">${value}</td>
    </tr>`;
}

function autoReplyHtml(name: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:'Exo 2',Arial,sans-serif;background:#070B18;color:#F2F4FF;padding:40px 20px;">
  <div style="max-width:600px;margin:0 auto;background:#0D1530;border:1px solid rgba(212,168,67,0.2);border-radius:4px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#9A6E2A,#D4A843);padding:24px 28px;">
      <h1 style="font-family:Georgia,serif;color:#060A15;font-size:20px;margin:0;">Thank You for Reaching Out</h1>
    </div>
    <div style="padding:28px;line-height:1.8;">
      <p style="font-size:15px;">Hi ${name},</p>
      <p style="font-size:14px;color:#B8C8DC;">
        We've received your inquiry and a member of our team will review it and reach out within <strong style="color:#F2F4FF;">1 business day</strong>.
      </p>
      <p style="font-size:14px;color:#B8C8DC;">
        For urgent security incidents requiring immediate assistance, please call us directly at
        <a href="tel:+18005550199" style="color:#D4A843;">+1 (800) MCG-RISK</a>.
      </p>
      <div style="margin:24px 0;padding:16px;background:#070B18;border-left:3px solid #D4A843;border-radius:2px;">
        <p style="font-size:13px;color:#7A8EAA;margin:0 0 4px;">What happens next?</p>
        <ul style="margin:6px 0 0 16px;padding:0;font-size:13px;color:#B8C8DC;line-height:2;">
          <li>A senior consultant will review your requirements</li>
          <li>We'll schedule a discovery call at your convenience</li>
          <li>You'll receive a tailored proposal within 3 business days</li>
        </ul>
      </div>
      <p style="font-size:13px;color:#7A8EAA;">— The Meridian Crest Group Team</p>
    </div>
  </div>
</body>
</html>`;
}

// ─── Send Functions ──────────────────────────────────────────────────────────
export async function sendLeadNotification(data: ContactFormData) {
  const resend = getResendClient();
  return resend.emails.send({
    from:    FROM,
    to:      [TO_LEAD],
    subject: `[MCG Lead] ${data.service || "General"} — ${data.company || data.name}`,
    html:    leadNotificationHtml(data),
    reply_to: data.email,
  });
}

export async function sendAutoReply(data: ContactFormData) {
  const resend = getResendClient();
  return resend.emails.send({
    from:    FROM,
    to:      [data.email],
    subject: "We've received your message — Meridian Crest Group",
    html:    autoReplyHtml(data.name),
  });
}

/** Send both emails concurrently */
export async function handleContactSubmission(data: ContactFormData) {
  const [lead, reply] = await Promise.allSettled([
    sendLeadNotification(data),
    sendAutoReply(data),
  ]);

  if (lead.status === "rejected") {
    console.error("[Email] Lead notification failed:", lead.reason);
  }
  if (reply.status === "rejected") {
    console.error("[Email] Auto-reply failed:", reply.reason);
  }

  // Return success if at least the lead notification was sent
  return lead.status === "fulfilled";
}
