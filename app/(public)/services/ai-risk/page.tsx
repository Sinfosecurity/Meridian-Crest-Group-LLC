import type { Metadata } from "next";
import Link from "next/link";
import { Brain, Network, BarChart3, FileCheck, Cpu, Eye, ArrowRight, ChevronRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, Card, SectionHeader, GoldDivider } from "@/components/ui";

export const metadata: Metadata = {
  title: "AI & Third-Party Risk Management",
  description:
    "AI-native TPRM: continuous vendor risk monitoring, AI governance, supply chain intelligence, and regulatory compliance automation for enterprise and government.",
};

const CAPABILITIES = [
  {
    icon: Network,
    title: "AI-Powered Vendor Assessment",
    description: "Automated deep-dive assessments of your entire vendor ecosystem using ML models trained on billions of risk signals. Reduce assessment time from weeks to hours.",
    features: ["Automated Questionnaire Analysis", "Financial Health Scoring", "Security Posture Evaluation", "Compliance Gap Detection"],
  },
  {
    icon: Eye,
    title: "Continuous Risk Monitoring",
    description: "Real-time surveillance across your third-party ecosystem. Our platform monitors news, dark web, regulatory filings, and security feeds 24/7 — alerting you to material risk changes immediately.",
    features: ["Real-Time Risk Alerts", "Dark Web Vendor Exposure", "Regulatory Filing Tracking", "Breach Notification Feed"],
  },
  {
    icon: Brain,
    title: "AI Governance & Model Risk",
    description: "As your organization adopts AI — or relies on vendors who do — model risk management becomes critical. We assess, audit, and govern AI systems against emerging frameworks.",
    features: ["AI Vendor Due Diligence", "Model Risk Assessment", "NIST AI RMF Alignment", "EU AI Act Readiness"],
  },
  {
    icon: Network,
    title: "Supply Chain Intelligence",
    description: "Map your fourth- and fifth-party dependencies. Our graph-based analysis identifies hidden concentration risk, geographic exposure, and single points of failure in your supply chain.",
    features: ["Nth-Party Mapping", "Concentration Risk Analysis", "Geopolitical Exposure", "Critical Dependency Alerts"],
  },
  {
    icon: FileCheck,
    title: "Regulatory Compliance Automation",
    description: "Automate evidence collection, control mapping, and reporting for DORA, FFIEC, SEC Cybersecurity Rule, HIPAA, and other TPRM-relevant regulations.",
    features: ["DORA Compliance", "SEC Cyber Rule Reporting", "FFIEC Vendor Management", "Automated Evidence Collection"],
  },
  {
    icon: BarChart3,
    title: "Risk Quantification & Reporting",
    description: "Translate technical risk into financial impact using FAIR methodology. Board-ready dashboards and executive reports that speak the language of business risk.",
    features: ["FAIR-Based Quantification", "Financial Impact Modeling", "Board-Ready Dashboards", "Trend Analysis Reports"],
  },
];

const STATS = [
  { value: "73%",   label: "Avg. Assessment Time Reduction" },
  { value: "4,000+",label: "Vendors Continuously Monitored" },
  { value: "FAIR",  label: "Risk Quantification Framework"  },
  { value: "NIST",  label: "AI RMF Aligned"                 },
];

const RISK_TIERS = [
  { tier: "Critical",    color: "text-red-400",    bg: "bg-red-500/10 border-red-500/25",  desc: "Financial institutions, healthcare, government — highest TPRM scrutiny", controls: "Full due diligence, annual on-site, continuous monitoring" },
  { tier: "High",        color: "text-gold-400",   bg: "bg-gold-400/10 border-gold-400/25", desc: "Data processors, cloud infrastructure, core business applications",       controls: "Comprehensive assessment, semi-annual review, automated monitoring" },
  { tier: "Moderate",    color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/25", desc: "Operational vendors with limited data access",                           controls: "Standard questionnaire, annual review, key metric monitoring" },
  { tier: "Low",         color: "text-green-400",  bg: "bg-green-500/10 border-green-500/25", desc: "Commodity vendors, low-sensitivity access",                            controls: "Lightweight assessment, biennial review" },
];

export default function AIRiskPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pt-32 pb-20 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#081020] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] opacity-[0.03]
                        bg-gold-400 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1240px] mx-auto w-full relative">
          <div className="inline-flex items-center gap-2 mb-5">
            <Cpu className="w-4 h-4 text-gold-400" />
            <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400">
              AI & Third-Party Risk
            </p>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary leading-tight mb-6 max-w-3xl">
            AI-Native Risk Management for the{" "}
            <span className="text-gradient-gold">Modern Enterprise</span>
          </h1>
          <p className="text-sm text-text-muted leading-relaxed max-w-xl mb-8">
            Your vendors carry your risk. Our AI-powered TPRM platform continuously assesses, monitors, and quantifies third-party exposure — giving you real-time visibility into risks your competitors can&apos;t see.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <Link href="/contact?service=ai-risk">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Start Risk Assessment
              </Button>
            </Link>
            <Link href="#capabilities">
              <Button variant="outline" size="lg">Explore Platform</Button>
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {["DORA Ready", "SEC Cyber Rule", "NIST AI RMF", "FAIR Certified", "ISO 27001"].map((tag) => (
              <div key={tag} className="flex items-center gap-1.5 text-[0.68rem] text-text-muted">
                <CheckCircle className="w-3 h-3 text-gold-600" />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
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
            tag="Platform Capabilities"
            title={<>End-to-End <span className="text-gradient-gold">TPRM Platform</span></>}
            subtitle="From initial onboarding to continuous monitoring — a single platform for your entire third-party risk lifecycle."
            className="mb-14"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map(({ icon: Icon, title, description, features }) => (
              <Card hover key={title} className="h-full flex flex-col p-7">
                <div className="w-11 h-11 border border-gold-600/30 rounded flex items-center justify-center
                                text-gold-400 mb-5 group-hover:border-gold-400/60 transition-colors">
                  <Icon className="w-5 h-5" />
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
            ))}
          </div>
        </div>
      </section>

      <GoldDivider className="mx-6" />

      {/* Vendor Tiering */}
      <section className="py-24 px-6 bg-navy-800/30">
        <div className="max-w-[1240px] mx-auto">
          <SectionHeader
            tag="Risk Tiering Model"
            title={<>Intelligent <span className="text-gradient-gold">Vendor Classification</span></>}
            subtitle="Not all vendors carry equal risk. Our AI automatically tiers vendors and applies the right level of oversight."
            className="mb-14"
          />
          <div className="grid md:grid-cols-2 gap-5">
            {RISK_TIERS.map(({ tier, color, bg, desc, controls }) => (
              <div key={tier} className={`card p-6 border ${bg}`}>
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="muted" className={color}>{tier} Risk</Badge>
                </div>
                <p className="text-[0.83rem] text-text-muted leading-6 mb-3">{desc}</p>
                <p className={`text-[0.78rem] font-medium ${color}`}>{controls}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="circuit-overlay opacity-[0.03]" />
        <div className="max-w-[720px] mx-auto text-center relative">
          <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-4">
            — Know Your Vendor Risk in Real Time —
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-5">
            Map Your Third-Party<br />
            <span className="text-gradient-gold">Exposure Today</span>
          </h2>
          <p className="text-sm text-text-muted leading-relaxed mb-8 max-w-md mx-auto">
            In 30 days, we&apos;ll inventory your vendor ecosystem, tier your risk exposure, and deliver an executive-ready risk register.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact?service=ai-risk">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Request a Demo
              </Button>
            </Link>
            <Link href="/case-studies?service=ai-risk">
              <Button variant="outline" size="lg" rightIcon={<ChevronRight className="w-4 h-4" />}>
                See Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
