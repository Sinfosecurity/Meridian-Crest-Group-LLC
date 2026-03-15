import type { Metadata } from "next";
import Link from "next/link";
import { getAllCaseStudies, type CaseStudy } from "@/lib/content";
import { Badge, GoldDivider } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import { ArrowRight, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real-world cybersecurity and IT transformation outcomes delivered by Meridian Crest Group.",
};

// Fallback data if no MDX files exist yet
const FALLBACK_CASES = [
  {
    slug: "federal-agency-cmmc",
    title: "DoD Contractor Achieves CMMC Level 2 Certification in 90 Days",
    client: "Defense Manufacturer",
    industry: "Defense",
    service: "Cybersecurity",
    date: "2025-02-01",
    challenge: "A Tier 1 DoD contractor faced a hard deadline for CMMC 2.0 Level 2 certification with 47 unresolved practices.",
    outcome: "Full CMMC Level 2 certification achieved 12 days ahead of contract deadline.",
    metrics: [
      { label: "Time to Certify", value: "90 Days", delta: "2× faster than industry avg" },
      { label: "Practices Remediated", value: "47/47", delta: "100% compliance" },
      { label: "Contract Value Retained", value: "$42M",  delta: "at risk without cert" },
    ],
  },
  {
    slug: "financial-tprm-transformation",
    title: "Regional Bank Reduces Vendor Risk Assessment Time by 73%",
    client: "Mid-Market Bank",
    industry: "Financial Services",
    service: "AI & Third-Party Risk",
    date: "2025-01-15",
    challenge: "Manual vendor assessment process taking 3–4 weeks per vendor across a 340-vendor ecosystem.",
    outcome: "AI-driven TPRM platform deployed; full vendor ecosystem continuously monitored in real time.",
    metrics: [
      { label: "Assessment Time",   value: "73%↓",   delta: "3 weeks → 4 days" },
      { label: "Vendors Monitored", value: "340",    delta: "continuous 24/7" },
      { label: "Risk Coverage",     value: "100%",   delta: "vs 40% previously" },
    ],
  },
  {
    slug: "healthcare-ir-ransomware",
    title: "Healthcare Network Contained Ransomware Incident in Under 2 Hours",
    client: "Regional Health System",
    industry: "Healthcare",
    service: "Cybersecurity",
    date: "2024-12-10",
    challenge: "Active ransomware infection spreading across a 12-hospital network during peak operating hours.",
    outcome: "Threat fully contained in 118 minutes. Zero patient data exfiltrated. No ransom paid.",
    metrics: [
      { label: "Containment Time",  value: "118min",  delta: "vs 5-day industry avg" },
      { label: "Data Exfiltrated",  value: "0 bytes", delta: "complete prevention" },
      { label: "Downtime",          value: "4 hrs",   delta: "vs 21-day avg breach" },
    ],
  },
  {
    slug: "enterprise-cloud-transformation",
    title: "Fortune 500 Manufacturer Migrates to Multi-Cloud with Zero Downtime",
    client: "Industrial Manufacturer",
    industry: "Enterprise",
    service: "IT Consulting",
    date: "2024-11-01",
    challenge: "Legacy on-premise infrastructure across 14 global data centers with aging hardware and high OpEx.",
    outcome: "Full multi-cloud migration completed in 8 months with zero service disruption and 41% OpEx reduction.",
    metrics: [
      { label: "OpEx Reduction",    value: "41%",   delta: "$3.2M annual savings"  },
      { label: "Downtime",          value: "0 hrs", delta: "zero-disruption migration" },
      { label: "Migration Timeline","value": "8mo", delta: "vs 18mo industry avg" },
    ],
  },
];

const INDUSTRY_MAP: Record<string, string> = {
  Defense:            "border-blue-500/25 text-blue-400",
  "Financial Services":"border-gold-400/25 text-gold-400",
  Healthcare:         "border-green-500/25 text-green-400",
  Enterprise:         "border-text-subtle/25 text-text-muted",
  Government:         "border-purple-500/25 text-purple-400",
};

export default async function CaseStudiesPage() {
  type CaseStudyListItem = Pick<
    CaseStudy,
    "slug" | "title" | "client" | "industry" | "service" | "date" | "challenge" | "outcome" | "metrics"
  >;

  const fromMdx: CaseStudyListItem[] = getAllCaseStudies().map((cs) => ({
    slug: cs.slug,
    title: cs.title,
    client: cs.client,
    industry: cs.industry,
    service: cs.service,
    date: cs.date,
    challenge: cs.challenge,
    outcome: cs.outcome,
    metrics: cs.metrics,
  }));

  const cases: CaseStudyListItem[] = fromMdx.length > 0 ? fromMdx : FALLBACK_CASES;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#0A1028] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="max-w-[1240px] mx-auto relative text-center">
          <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-4">
            — Proven Outcomes —
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-5">
            Client <span className="text-gradient-gold">Case Studies</span>
          </h1>
          <p className="text-sm text-text-muted leading-relaxed max-w-xl mx-auto">
            Real engagements. Measurable results. See how Meridian Crest Group delivers outcomes across cybersecurity, risk management, and IT transformation.
          </p>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-20 px-6">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {cases.map(({ slug, title, client, industry, service, date, challenge, outcome, metrics }) => (
              <Link key={slug} href={`/case-studies/${slug}`} className="group block">
                <article className="card h-full flex flex-col p-7
                                    hover:border-gold-400/50 hover:-translate-y-2 hover:shadow-gold-lg
                                    transition-all duration-400">
                  {/* Tags */}
                  <div className="flex items-center gap-2 flex-wrap mb-5">
                    <Badge variant="gold">{service}</Badge>
                    <span className={`text-[0.6rem] font-bold uppercase tracking-wider
                                     px-2.5 py-1 rounded-sm border bg-transparent
                                     ${INDUSTRY_MAP[industry] || "text-text-muted border-white/10"}`}>
                      {industry}
                    </span>
                    <span className="text-[0.68rem] text-text-subtle ml-auto">
                      {formatDate(date, { month: "short", year: "numeric" })}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="font-display text-lg font-bold text-text-primary leading-snug mb-3
                                 group-hover:text-gold-300 transition-colors">
                    {title}
                  </h2>

                  {/* Client */}
                  <p className="text-[0.72rem] font-bold uppercase tracking-wider text-text-subtle mb-4">
                    {client}
                  </p>

                  {/* Challenge → Outcome */}
                  <p className="text-[0.83rem] text-text-muted leading-7 mb-5 flex-1 line-clamp-3">
                    {challenge}
                  </p>

                  {/* Outcome */}
                  <p className="text-[0.82rem] text-[#8FD4A0] leading-6 mb-5 italic">
                    ✓ {outcome}
                  </p>

                  {/* Metrics */}
                  {metrics && (
                    <div className="grid grid-cols-3 gap-3 pt-5 border-t border-border-gold">
                      {metrics.map(({ label, value, delta }) => (
                        <div key={label}>
                          <p className="font-display text-lg font-bold text-gold-400 leading-tight">{value}</p>
                          <p className="text-[0.62rem] text-text-subtle mt-0.5 leading-4">{label}</p>
                          {delta && (
                            <p className="text-[0.58rem] text-green-400 mt-0.5 flex items-center gap-0.5">
                              <TrendingUp className="w-2.5 h-2.5" />{delta}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Read More */}
                  <div className="flex items-center gap-1 text-[0.72rem] font-bold uppercase tracking-wider
                                  text-gold-400 mt-5 group-hover:gap-2 transition-all">
                    Read Full Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider className="mx-6" />

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[600px] mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
            Ready to Become Our Next Success Story?
          </h2>
          <p className="text-sm text-text-muted mb-7">
            Schedule a risk assessment and let us show you what measurable outcomes look like for your organization.
          </p>
          <Link href="/contact">
            <button className="btn-primary px-8 py-4 text-[0.76rem] flex items-center gap-2 mx-auto">
              Get Your Free Assessment
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}
