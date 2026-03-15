import type { Metadata } from "next";
import Link from "next/link";
import {
  Server, Cloud, BarChart3, Users, Zap, Settings2,
  ArrowRight, ChevronRight, CheckCircle, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, SectionHeader, GoldDivider } from "@/components/ui";

export const metadata: Metadata = {
  title: "IT Strategy & Consulting",
  description:
    "Strategic IT consulting, managed infrastructure, cloud transformation, and 24/7 managed services for enterprise and mid-market organizations.",
};

const CAPABILITIES = [
  {
    icon: BarChart3,
    title: "IT Strategy & Roadmapping",
    description: "Align technology investments with business outcomes. We deliver 3–5 year technology roadmaps that balance modernization ambition with operational stability and budget reality.",
    features: ["Technology Portfolio Assessment", "3–5 Year IT Roadmap", "Budget Optimization", "Vendor Rationalization"],
  },
  {
    icon: Cloud,
    title: "Cloud Transformation",
    description: "Multi-cloud strategy and migration execution for AWS, Azure, and GCP. We handle architecture, migration, cost optimization, and governance — not just lift-and-shift.",
    features: ["Multi-Cloud Architecture", "Zero-Downtime Migration", "FinOps & Cost Optimization", "Cloud Governance Framework"],
  },
  {
    icon: Server,
    title: "Managed Infrastructure",
    description: "Fully managed on-premise, hybrid, and cloud infrastructure with 99.9% uptime SLA. Proactive monitoring, patch management, and capacity planning included.",
    features: ["99.9% Uptime SLA", "24/7 Monitoring & Alerting", "Patch Management", "Capacity Planning"],
  },
  {
    icon: Users,
    title: "24/7 Help Desk & NOC",
    description: "Tier 1–3 helpdesk support and Network Operations Center staffed by certified engineers. Average response time under 4 minutes. White-glove support for executive users.",
    features: ["<4min Average Response", "Tier 1–3 Support", "Executive White-Glove", "ITSM Workflow Integration"],
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "End-to-end program management for complex digital transformation initiatives. From ERP modernization to process automation and AI adoption strategy.",
    features: ["ERP Modernization", "Process Automation (RPA/AI)", "Change Management", "Program Governance"],
  },
  {
    icon: Settings2,
    title: "vCIO / Fractional CIO",
    description: "Senior technology leadership without the full-time cost. Our vCIOs embed with your organization to drive strategy, manage vendors, and represent IT at the board level.",
    features: ["Board-Level Representation", "Vendor Management", "Technology Governance", "M&A Due Diligence Support"],
  },
];

const STATS = [
  { value: "40%",   label: "Average IT Cost Reduction" },
  { value: "99.9%", label: "Managed Infrastructure SLA" },
  { value: "<4min", label: "Help Desk Response Time"    },
  { value: "500+",  label: "Clients Supported"          },
];

const ENGAGEMENT_MODELS = [
  {
    name: "Project-Based",
    icon: TrendingUp,
    desc: "Defined scope, timeline, and outcome. Ideal for transformations, migrations, and one-time assessments.",
    use: ["Cloud Migration", "ERP Modernization", "Security Overhaul", "IT Assessments"],
  },
  {
    name: "Managed Services",
    icon: Server,
    desc: "Ongoing management of your IT infrastructure and operations at a predictable monthly cost.",
    use: ["Infrastructure Mgmt", "Help Desk & NOC", "Patch Management", "Monitoring"],
  },
  {
    name: "Advisory Retainer",
    icon: BarChart3,
    desc: "Senior strategic guidance on-demand. A vCIO or consulting team embedded on a fractional basis.",
    use: ["vCIO Services", "Vendor Management", "Board Advisory", "Strategic Planning"],
  },
];

export default function ITConsultingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pt-32 pb-20 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#0A1028] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] opacity-[0.04]
                        bg-gold-400 rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-[1240px] mx-auto w-full relative">
          <div className="inline-flex items-center gap-2 mb-5">
            <Server className="w-4 h-4 text-gold-400" />
            <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400">
              IT Strategy & Consulting
            </p>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary leading-tight mb-6 max-w-3xl">
            IT Excellence That Drives{" "}
            <span className="text-gradient-gold">Business Outcomes</span>
          </h1>
          <p className="text-sm text-text-muted leading-relaxed max-w-xl mb-8">
            From fractional CIO services to fully managed infrastructure, Meridian Crest Group delivers the technology strategy and operational excellence that lets your business focus on what it does best.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact?service=it-consulting">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Schedule a Discovery Call
              </Button>
            </Link>
            <Link href="#capabilities">
              <Button variant="outline" size="lg">Explore Services</Button>
            </Link>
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
            tag="What We Deliver"
            title={<>Full-Stack IT <span className="text-gradient-gold">Services</span></>}
            subtitle="From strategic roadmapping to hands-on managed operations — all under one roof."
            className="mb-14"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map(({ icon: Icon, title, description, features }) => (
              <Card hover key={title} className="h-full flex flex-col p-7">
                <div className="w-11 h-11 border border-gold-600/30 rounded flex items-center justify-center
                                text-gold-400 mb-5">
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

      {/* Engagement Models */}
      <section className="py-24 px-6 bg-navy-800/30">
        <div className="max-w-[1240px] mx-auto">
          <SectionHeader
            tag="Engagement Models"
            title={<>Work With Us the <span className="text-gradient-gold">Way You Need</span></>}
            subtitle="Three flexible models designed to fit your organization's maturity, budget, and goals."
            center
            className="mb-14"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {ENGAGEMENT_MODELS.map(({ name, icon: Icon, desc, use }) => (
              <div key={name} className="card p-8 text-center hover:border-gold-400/40 transition-colors">
                <div className="w-12 h-12 border border-gold-600/30 rounded-md flex items-center justify-center
                                text-gold-400 mx-auto mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-base font-bold text-text-primary mb-3">{name}</h3>
                <p className="text-[0.82rem] text-text-muted leading-7 mb-5">{desc}</p>
                <ul className="text-left flex flex-col gap-2">
                  {use.map((u) => (
                    <li key={u} className="flex items-center gap-2 text-[0.78rem] text-text-muted">
                      <span className="w-1 h-1 bg-gold-400 rounded-full flex-shrink-0" />
                      {u}
                    </li>
                  ))}
                </ul>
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
            — Let&apos;s Build Your Technology Advantage —
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-5">
            Start with a Free<br/>
            <span className="text-gradient-gold">IT Assessment</span>
          </h2>
          <p className="text-sm text-text-muted leading-relaxed mb-8 max-w-md mx-auto">
            In one conversation we&apos;ll identify your top 3 technology gaps and a clear path to closing them.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact?service=it-consulting">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Schedule Discovery Call
              </Button>
            </Link>
            <Link href="/case-studies">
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
