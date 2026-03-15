import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield, Eye, Lock, AlertTriangle, CheckCircle,
  Target, Activity, FileSearch, ArrowRight, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, Card, SectionHeader } from "@/components/ui";
import { GoldDivider } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cybersecurity Advisory",
  description:
    "Enterprise-grade cybersecurity: SOC-as-a-Service, penetration testing, zero-trust architecture, CMMC, and rapid incident response powered by NIST and MITRE ATT&CK frameworks.",
};

// ─── Data ──────────────────────────────────────────────────────────────────
const CAPABILITIES = [
  {
    icon: Eye,
    title: "SOC-as-a-Service",
    description:
      "24/7 Security Operations Center powered by advanced SIEM/SOAR platforms. Continuous monitoring across your entire attack surface with sub-15-minute detection SLAs.",
    features: ["SIEM/SOAR Integration", "24/7 Threat Monitoring", "Custom Detection Rules", "Quarterly Threat Reports"],
    id: "soc",
  },
  {
    icon: Target,
    title: "Penetration Testing & Red Team",
    description:
      "Adversary-simulated attacks mapped to MITRE ATT&CK. From network and application testing to full-scope red team operations that test your detection and response capabilities.",
    features: ["Network & App PenTest", "Red Team Operations", "Social Engineering", "Physical Security Assessment"],
  },
  {
    icon: Lock,
    title: "Zero-Trust Architecture",
    description:
      "Design and implement a verified, never-trust architecture aligned with NIST SP 800-207 and Executive Order 14028. Our engineers have delivered ZTA for federal agencies and Fortune 500s.",
    features: ["Identity & Access Management", "Microsegmentation", "Device Trust Enforcement", "Continuous Verification"],
  },
  {
    icon: AlertTriangle,
    title: "Incident Response",
    description:
      "When seconds matter, our IR team responds with speed and precision. Average time-to-containment under 2 hours. Post-incident forensics and regulatory notification support included.",
    features: ["<2hr Response SLA", "Forensic Investigation", "Ransomware Remediation", "Regulatory Notifications"],
  },
  {
    icon: FileSearch,
    title: "Compliance & Audit Readiness",
    description:
      "Navigate complex regulatory landscapes with a team that has delivered successful audits across CMMC, SOC 2 Type II, ISO 27001, FedRAMP, and PCI-DSS.",
    features: ["CMMC 2.0 Preparation", "SOC 2 Type II Readiness", "FedRAMP Authorization", "Gap Assessments"],
    id: "compliance",
  },
  {
    icon: Activity,
    title: "Threat Intelligence",
    description:
      "Strategic and tactical threat intelligence tailored to your sector. Nation-state threat tracking, dark web monitoring, and attack surface management for proactive defense.",
    features: ["Dark Web Monitoring", "Nation-State Tracking", "Attack Surface Mgmt", "Custom Intel Feeds"],
  },
];

const FRAMEWORKS = ["NIST CSF 2.0", "MITRE ATT&CK", "CMMC 2.0", "CIS Controls v8", "ISO 27001", "Zero Trust (NIST 800-207)", "FedRAMP", "DISA STIGs"];

const STATS = [
  { value: "<2hr",  label: "Mean Time to Contain"  },
  { value: "99.8%", label: "Threat Detection Rate"  },
  { value: "0",     label: "Breaches Post-Engagement"},
  { value: "400+",  label: "Audits Delivered"        },
];

const PROCESS = [
  { n: "01", title: "Discovery & Scoping",   desc: "Define scope, threat profile, and compliance requirements with your stakeholders." },
  { n: "02", title: "Risk & Gap Assessment", desc: "Comprehensive baseline of your current security posture against target frameworks." },
  { n: "03", title: "Remediation Planning",  desc: "Prioritized roadmap with cost-benefit analysis and implementation timelines." },
  { n: "04", title: "Implementation",        desc: "Hands-on deployment of controls, configurations, and integrations by certified engineers." },
  { n: "05", title: "Validation & Testing",  desc: "Penetration testing and tabletop exercises to verify control effectiveness." },
  { n: "06", title: "Ongoing Monitoring",    desc: "Continuous SOC coverage, quarterly reviews, and annual reassessment." },
];

// ─── Page ───────────────────────────────────────────────────────────────────
export default function CybersecurityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pt-32 pb-20 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#0A1028] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[400px] h-[400px] opacity-[0.04]
                        bg-gold-400 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1240px] mx-auto w-full relative">
          <div className="inline-flex items-center gap-2 mb-5">
            <Shield className="w-4 h-4 text-gold-400" />
            <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400">
              Cybersecurity Advisory
            </p>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary leading-tight mb-6 max-w-3xl">
            Advanced Cybersecurity for{" "}
            <span className="text-gradient-gold">High-Stakes Environments</span>
          </h1>
          <p className="text-sm text-text-muted leading-relaxed max-w-xl mb-8">
            Enterprise SOC, penetration testing, zero-trust architecture, and rapid incident response — engineered for organizations where a breach is not an option. NIST · MITRE ATT&CK · CMMC certified.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact?service=cybersecurity">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Schedule a Security Assessment
              </Button>
            </Link>
            <Link href="#capabilities">
              <Button variant="outline" size="lg">View Capabilities</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-border-gold bg-navy-800/50">
        <div className="max-w-[1240px] mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-2xl md:text-3xl font-bold text-gold-400">{value}</p>
              <p className="text-[0.68rem] font-bold tracking-wider uppercase text-text-muted mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-24 px-6">
        <div className="max-w-[1240px] mx-auto">
          <SectionHeader
            tag="Our Capabilities"
            title={<>Comprehensive Security <span className="text-gradient-gold">Services</span></>}
            subtitle="Every engagement is led by senior certified professionals — not junior analysts. We solve the hard problems."
            className="mb-14"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map(({ icon: Icon, title, description, features, id }) => (
              <div key={title} id={id} className="group">
                <Card hover className="h-full flex flex-col p-7">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 border border-gold-600/30 rounded flex items-center justify-center
                                    text-gold-400 group-hover:border-gold-400/60 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant="gold">{title.split(" ")[0]}</Badge>
                  </div>
                  <h3 className="font-display text-base font-bold text-text-primary mb-3">{title}</h3>
                  <p className="text-[0.83rem] text-text-muted leading-7 mb-5 flex-1">{description}</p>
                  <ul className="flex flex-col gap-2">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[0.8rem] text-[#B8C8DC]">
                        <CheckCircle className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider className="mx-6" />

      {/* Engagement Process */}
      <section className="py-24 px-6 bg-navy-800/30">
        <div className="max-w-[1240px] mx-auto">
          <SectionHeader
            tag="Engagement Methodology"
            title={<>Our <span className="text-gradient-gold">6-Phase</span> Security Engagement</>}
            subtitle="A repeatable, outcome-driven process honed across 400+ engagements."
            className="mb-14"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS.map(({ n, title, desc }) => (
              <div key={n} className="relative">
                <div className="card p-6 h-full">
                  <span className="font-display text-[2.5rem] font-bold text-gold-400/15 leading-none block mb-3">
                    {n}
                  </span>
                  <h4 className="font-display text-sm font-bold text-text-primary mb-2">{title}</h4>
                  <p className="text-[0.8rem] text-text-muted leading-7">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frameworks */}
      <section className="py-16 px-6">
        <div className="max-w-[1240px] mx-auto">
          <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-text-subtle mb-6 text-center">
            Frameworks & Standards We Operate In
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {FRAMEWORKS.map((f) => (
              <Badge key={f} variant="muted" className="text-[0.65rem] px-3 py-1.5">{f}</Badge>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider className="mx-6" />

      {/* CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800/40 via-transparent to-navy-900/40" />
        <div className="max-w-[720px] mx-auto text-center relative">
          <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-4">
            — Ready to Strengthen Your Security Posture? —
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-5">
            Start with a Free<br />
            <span className="text-gradient-gold">Security Assessment</span>
          </h2>
          <p className="text-sm text-text-muted leading-relaxed mb-8 max-w-md mx-auto">
            Our senior consultants will map your attack surface and identify your highest-priority risks — at no cost, with no obligation.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact?service=cybersecurity">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Get My Free Assessment
              </Button>
            </Link>
            <Link href="/case-studies?service=cybersecurity">
              <Button variant="outline" size="lg" rightIcon={<ChevronRight className="w-4 h-4" />}>
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
