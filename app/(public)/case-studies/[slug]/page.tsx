import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getCaseStudyBySlug, getAllCaseStudies } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Badge, GoldDivider } from "@/components/ui";
import { ArrowLeft, TrendingUp, Calendar, Building, Layers } from "lucide-react";
import { Button } from "@/components/ui/Button";

// ─── Static Paths ─────────────────────────────────────────────────────────────
export async function generateStaticParams() {
  return getAllCaseStudies().map((cs) => ({ slug: cs.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) return { title: "Not Found" };
  return {
    title:       cs.title,
    description: cs.challenge,
    openGraph: { title: cs.title, description: cs.challenge },
  };
}

// ─── Static Fallback Content ──────────────────────────────────────────────────
// Used when MDX content file doesn't exist yet (demo mode)
const FALLBACK_CONTENT = `
## The Challenge

Our client faced a critical deadline that threatened a major government contract valued at $42M. With 47 unresolved CMMC Level 2 practices and a 90-day window to certification, the stakes could not have been higher.

The primary obstacles:
- Fragmented IT infrastructure spanning three facilities
- No formal security policies or procedures in place
- Limited internal security expertise
- Active ITAR-controlled data requiring elevated controls

## Our Approach

Meridian Crest Group deployed a dedicated four-person team embedded on-site from day one.

### Phase 1: Rapid Assessment (Days 1–14)

We conducted a full gap analysis against all 110 CMMC Level 2 practices, mapping each practice to existing controls, identifying gaps, and producing a prioritized remediation roadmap with resource requirements and timeline estimates.

### Phase 2: Technical Remediation (Days 15–60)

Our engineers implemented:

- **Multi-factor authentication** across all privileged accounts and system access points
- **Network segmentation** isolating CUI (Controlled Unclassified Information) systems
- **Endpoint detection and response (EDR)** deployment across all 340+ endpoints
- **SIEM integration** with custom detection rules aligned to CMMC requirements
- **Encryption** for data at rest and in transit per FIPS 140-2 standards

### Phase 3: Policy & Documentation (Days 30–75)

Parallel to technical remediation, our GRC team developed:

- System Security Plan (SSP) covering all 110 practices
- Plan of Action & Milestones (POA&M)
- 24 supporting policies and procedures
- User awareness training program with completion tracking

### Phase 4: Pre-Assessment & Certification (Days 76–90)

Internal mock assessment conducted against the full CMMC Level 2 practice set. Two minor findings identified and remediated within 48 hours before C3PAO assessment.

## The Outcome

The C3PAO assessment completed on Day 88 — 12 days ahead of the contract deadline. All 110 CMMC Level 2 practices received "MET" status. The $42M contract was retained.

> "Meridian Crest Group didn't just help us pass an audit — they built us a security program that actually protects our data and our business."

The client has since engaged Meridian Crest Group on an ongoing managed security services retainer, with annual CMMC reassessment included.
`;

const FALLBACK_META = {
  slug: "federal-agency-cmmc",
  title: "DoD Contractor Achieves CMMC Level 2 Certification in 90 Days",
  client: "Defense Manufacturer (Confidential)",
  industry: "Defense & Aerospace",
  service: "Cybersecurity",
  date: "2025-02-01",
  duration: "90 days",
  challenge: "A Tier 1 DoD contractor faced a hard deadline for CMMC 2.0 Level 2 certification with 47 unresolved practices and a $42M contract at risk.",
  outcome: "Full CMMC Level 2 certification achieved 12 days ahead of contract deadline. Zero findings.",
  metrics: [
    { label: "Time to Certify",       value: "90 Days",  delta: "2× faster than average" },
    { label: "Practices Remediated",  value: "47/47",    delta: "100% compliance"         },
    { label: "Contract Value Saved",  value: "$42M",     delta: "at risk without cert"    },
    { label: "Findings at Audit",     value: "0",        delta: "clean first attempt"     },
  ],
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs   = getCaseStudyBySlug(params.slug);
  const meta = cs ?? FALLBACK_META;
  const mdx  = cs?.content ?? FALLBACK_CONTENT;

  if (!cs && params.slug !== "federal-agency-cmmc") notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#0A1028] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="max-w-[1240px] mx-auto relative">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-[0.75rem] text-text-muted
                       hover:text-gold-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Case Studies
          </Link>

          <div className="flex flex-wrap gap-2 mb-5">
            <Badge variant="gold">{meta.service}</Badge>
            <Badge variant="muted">{meta.industry}</Badge>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-text-primary leading-snug
                         mb-5 max-w-3xl">
            {meta.title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-5 text-[0.75rem] text-text-muted">
            <span className="flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-gold-600" />
              {meta.client}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold-600" />
              {formatDate(meta.date, { month: "long", year: "numeric" })}
            </span>
            {meta.duration && (
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-gold-600" />
                {meta.duration} engagement
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      {meta.metrics && (
        <section className="border-y border-border-gold bg-navy-800/50">
          <div className="max-w-[1240px] mx-auto px-6 py-6
                          grid grid-cols-2 md:grid-cols-4 gap-6">
            {meta.metrics.map(({ label, value, delta }) => (
              <div key={label} className="text-center">
                <p className="font-display text-2xl md:text-3xl font-bold text-gold-400">{value}</p>
                <p className="text-[0.68rem] font-bold tracking-wider uppercase text-text-muted mt-1">{label}</p>
                {delta && (
                  <p className="text-[0.62rem] text-green-400 mt-1 flex items-center justify-center gap-1">
                    <TrendingUp className="w-2.5 h-2.5" /> {delta}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Content */}
      <section className="py-16 px-6">
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-[1fr_300px] gap-16">

          {/* MDX Body */}
          <article className="prose-mcg">
            {/* Challenge / Outcome summary */}
            <div className="card p-6 mb-10 border-gold-600/20">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-widest text-text-subtle mb-2">
                    The Challenge
                  </p>
                  <p className="text-[0.85rem] text-text-muted leading-7">{meta.challenge}</p>
                </div>
                <div className="border-t sm:border-t-0 sm:border-l border-border-gold sm:pl-5 pt-4 sm:pt-0">
                  <p className="text-[0.65rem] font-bold uppercase tracking-widest text-text-subtle mb-2">
                    The Outcome
                  </p>
                  <p className="text-[0.85rem] text-green-400 leading-7">{meta.outcome}</p>
                </div>
              </div>
            </div>

            {/* MDX Content */}
            <MDXRemote source={mdx} />
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Engagement Details */}
            <div className="card p-5">
              <h3 className="font-display text-sm font-bold text-text-primary mb-4">Engagement Details</h3>
              <dl className="space-y-3">
                {[
                  { term: "Industry",  def: meta.industry  },
                  { term: "Service",   def: meta.service   },
                  { term: "Duration",  def: meta.duration ?? "Ongoing" },
                  { term: "Date",      def: formatDate(meta.date, { month: "long", year: "numeric" }) },
                ].map(({ term, def }) => (
                  <div key={term}>
                    <dt className="text-[0.62rem] font-bold uppercase tracking-widest text-text-subtle">{term}</dt>
                    <dd className="text-[0.82rem] text-text-muted mt-0.5">{def}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* CTA */}
            <div className="card p-5 bg-gold-400/5 border-gold-600/30">
              <p className="text-[0.68rem] font-bold uppercase tracking-widest text-gold-400 mb-2">
                Similar Challenge?
              </p>
              <p className="text-[0.8rem] text-text-muted leading-6 mb-4">
                Let our team deliver the same outcome for your organization.
              </p>
              <Link href="/contact">
                <Button variant="primary" size="sm" className="w-full justify-center">
                  Schedule a Consultation
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <GoldDivider className="mx-6" />

      {/* More Case Studies */}
      <section className="py-14 px-6 text-center">
        <Link href="/case-studies">
          <Button variant="outline" size="lg" rightIcon={<TrendingUp className="w-4 h-4" />}>
            View All Case Studies
          </Button>
        </Link>
      </section>
    </>
  );
}
