"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { FormField, Input, Textarea, Select } from "@/components/ui";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";

// ─── Validation Schema ───────────────────────────────────────────────────────
const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  phone:   z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  urgency: z.enum(["normal", "urgent", "critical"]),
  message: z.string().min(20, "Please provide at least 20 characters describing your needs"),
  consent: z.boolean().refine((v) => v === true, "Please agree to the privacy policy"),
});

type FormValues = z.infer<typeof schema>;

const SERVICE_OPTIONS = [
  { value: "",                  label: "Select a service area..." },
  { value: "it-consulting",     label: "IT Consulting & Managed Services" },
  { value: "cybersecurity",     label: "Cybersecurity Advisory" },
  { value: "ai-risk",           label: "AI & Third-Party Risk Management" },
  { value: "compliance",        label: "Compliance & Audit Readiness" },
  { value: "incident-response", label: "Incident Response (Urgent)" },
  { value: "general",           label: "General Inquiry" },
];

const URGENCY_OPTIONS = [
  { value: "normal",   label: "Normal — Response within 1 business day" },
  { value: "urgent",   label: "Urgent — Response within 4 hours" },
  { value: "critical", label: "Critical — Active security incident" },
];

const CONTACT_INFO = [
  { Icon: Mail,    label: "Email",    value: "contact@meridiancrestgroup.com", href: "mailto:contact@meridiancrestgroup.com" },
  { Icon: Phone,   label: "Phone",   value: "+1 (800) MCG-RISK",              href: "tel:+18006247475" },
  { Icon: MapPin,  label: "Office",  value: "Washington, DC Metropolitan Area", href: null },
  { Icon: Clock,   label: "Hours",   value: "Mon–Fri 8AM–7PM ET | 24/7 for incidents", href: null },
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { urgency: "normal" },
  });

  const onSubmit = async (data: FormValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Submission failed");
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "An unexpected error occurred");
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Header */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#0A1028] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="max-w-[1240px] mx-auto relative text-center">
          <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-4">
            — Start the Conversation —
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-5">
            Get Your Free <span className="text-gradient-gold">Risk Assessment</span>
          </h1>
          <p className="text-sm text-text-muted leading-relaxed max-w-xl mx-auto">
            Our senior consultants typically uncover 12–18 critical findings in their initial assessment. The first conversation is always at no cost and no obligation.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-[400px_1fr] gap-16">

          {/* Left — Contact Info */}
          <div>
            <h2 className="font-display text-xl font-bold text-text-primary mb-2">Contact Information</h2>
            <p className="text-[0.83rem] text-text-muted leading-7 mb-8">
              Reach us directly or fill in the form and we&apos;ll be in touch within one business day.
            </p>

            <div className="flex flex-col gap-5 mb-10">
              {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-9 h-9 border border-gold-600/30 rounded flex items-center justify-center
                                  text-gold-400 flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-widest text-text-subtle mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-[0.88rem] text-text-muted hover:text-gold-400 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-[0.88rem] text-text-muted">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick response badge */}
            <div className="card p-5 border-gold-600/20">
              <p className="text-[0.68rem] font-bold uppercase tracking-widest text-gold-400 mb-2">
                24/7 Incident Response
              </p>
              <p className="text-[0.8rem] text-text-muted leading-6">
                Experiencing an active security incident? Call our emergency line immediately:
              </p>
              <a href="tel:+18006247475"
                 className="block mt-3 font-display text-lg font-bold text-gold-400 hover:text-gold-200 transition-colors">
                +1 (800) MCG-RISK
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {status === "success" ? (
              <div className="card p-10 text-center border-green-500/25 bg-green-500/5">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="font-display text-xl font-bold text-text-primary mb-3">
                  Message Received
                </h3>
                <p className="text-sm text-text-muted leading-7 max-w-md mx-auto">
                  Thank you for reaching out. A senior consultant will review your requirements and contact you within 1 business day. Check your inbox for a confirmation email.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="card p-8 md:p-10">
                  <h3 className="font-display text-lg font-bold text-text-primary mb-7">
                    Tell Us About Your Needs
                  </h3>

                  {status === "error" && (
                    <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/25 rounded p-4 mb-6">
                      <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <p className="text-sm text-red-400">{errorMsg}</p>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <FormField label="Full Name" required error={errors.name?.message}>
                      <Input {...register("name")} placeholder="Jane Smith" error={!!errors.name} />
                    </FormField>
                    <FormField label="Work Email" required error={errors.email?.message}>
                      <Input {...register("email")} type="email" placeholder="jane@company.com" error={!!errors.email} />
                    </FormField>
                    <FormField label="Company" error={errors.company?.message}>
                      <Input {...register("company")} placeholder="Acme Corporation" />
                    </FormField>
                    <FormField label="Phone" error={errors.phone?.message}>
                      <Input {...register("phone")} type="tel" placeholder="+1 (555) 000-0000" />
                    </FormField>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <FormField label="Service Area" required error={errors.service?.message}>
                      <Select {...register("service")} options={SERVICE_OPTIONS} error={!!errors.service} />
                    </FormField>
                    <FormField label="Response Priority" error={errors.urgency?.message}>
                      <Select {...register("urgency")} options={URGENCY_OPTIONS} />
                    </FormField>
                  </div>

                  <FormField label="Tell Us More" required error={errors.message?.message} className="mb-5">
                    <Textarea
                      {...register("message")}
                      placeholder="Describe your environment, challenges, and what you'd like to achieve..."
                      rows={5}
                      error={!!errors.message}
                    />
                  </FormField>

                  {/* Consent */}
                  <label className="flex items-start gap-3 cursor-pointer mb-7">
                    <input
                      {...register("consent")}
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 accent-gold-400 cursor-pointer"
                    />
                    <span className="text-xs text-text-muted leading-5">
                      I agree to the{" "}
                      <a href="/privacy" className="text-gold-400 underline underline-offset-2">Privacy Policy</a>{" "}
                      and consent to Meridian Crest Group contacting me about my inquiry.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-red-400 -mt-5 mb-5">⚠ {errors.consent.message}</p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={status === "loading"}
                    rightIcon={<Send className="w-4 h-4" />}
                    className="w-full justify-center"
                  >
                    Send My Request
                  </Button>

                  <p className="text-[0.68rem] text-text-subtle text-center mt-4">
                    Your information is encrypted and never shared. Typical response time: 4–8 business hours.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
