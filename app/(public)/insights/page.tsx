import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, type Post } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { GoldDivider, SectionHeader } from "@/components/ui";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights & Thought Leadership",
  description:
    "Expert analysis on cybersecurity, AI risk management, and IT strategy from the Meridian Crest Group team.",
};

// Fallback posts for demo
const FALLBACK_POSTS = [
  {
    slug: "hidden-dangers-ai-vendors",
    title: "The Hidden Dangers of AI-Powered Third-Party Vendors",
    description: "As AI becomes embedded in vendor ecosystems, organizations face exponential supply chain risk. Our framework for AI-native TPRM assessments and continuous monitoring.",
    date: "2025-03-01",
    author: "Dr. Marcus Webb",
    category: "AI Risk",
    readingTime: "8 min read",
    featured: true,
  },
  {
    slug: "zero-trust-federal",
    title: "Zero Trust in Federal Environments: A Practical Implementation Guide",
    description: "OMB M-22-09 mandated zero trust for federal agencies. Here's how we operationalize it beyond compliance checkboxes — with measurable outcomes.",
    date: "2025-02-14",
    author: "Sarah Chen, CISSP",
    category: "Cybersecurity",
    readingTime: "12 min read",
    featured: true,
  },
  {
    slug: "cmmc-2-final-rule",
    title: "CMMC 2.0 Final Rule: What Defense Contractors Must Do Now",
    description: "The DoD's finalized CMMC 2.0 rule changes the compliance landscape for every defense contractor. A practitioner's breakdown of Level 2 and Level 3 requirements.",
    date: "2025-01-22",
    author: "James Porter, CISM",
    category: "Compliance",
    readingTime: "10 min read",
    featured: true,
  },
  {
    slug: "sec-cyber-rule-2024",
    title: "SEC Cybersecurity Disclosure Rule: What Public Companies Must Disclose",
    description: "The SEC's new cyber incident reporting and governance disclosure requirements took effect December 2023. Here's what your board and legal team need to know.",
    date: "2025-01-08",
    author: "Sarah Chen, CISSP",
    category: "Compliance",
    readingTime: "9 min read",
    featured: false,
  },
  {
    slug: "ai-act-vendor-risk",
    title: "EU AI Act: Implications for US Enterprises Using EU-Based AI Vendors",
    description: "The EU AI Act creates significant obligations for high-risk AI systems. US companies with European vendors or customers need to understand their exposure now.",
    date: "2024-12-18",
    author: "Dr. Marcus Webb",
    category: "AI Risk",
    readingTime: "11 min read",
    featured: false,
  },
  {
    slug: "cloud-migration-security",
    title: "The Security-First Cloud Migration: 7 Controls You Can't Skip",
    description: "Cloud migrations introduce a predictable set of security gaps. After 50+ enterprise migrations, here are the seven controls that prevent 80% of post-migration incidents.",
    date: "2024-12-05",
    author: "Alex Rivera",
    category: "IT Strategy",
    readingTime: "7 min read",
    featured: false,
  },
];

const CATEGORY_STYLES: Record<string, string> = {
  "Cybersecurity": "bg-blue-500/10 text-blue-400 border-blue-500/25",
  "AI Risk":       "bg-gold-400/10 text-gold-400 border-gold-400/25",
  "Compliance":    "bg-green-500/10 text-green-400 border-green-500/25",
  "IT Strategy":   "bg-white/5 text-text-muted border-white/10",
};

export default async function InsightsPage() {
  type InsightsPost = Pick<Post, "slug" | "title" | "description" | "date" | "author" | "category" | "readingTime" | "featured">;
  let posts: InsightsPost[] = getAllPosts();
  if (posts.length === 0) posts = FALLBACK_POSTS;

  const featured = posts.filter((p) => p.featured).slice(0, 3);
  const remaining = posts.filter((p) => !p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#0A1028] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="max-w-[1240px] mx-auto relative text-center">
          <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-4">
            — Thought Leadership —
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-5">
            Intelligence & <span className="text-gradient-gold">Insights</span>
          </h1>
          <p className="text-sm text-text-muted leading-relaxed max-w-xl mx-auto">
            Practitioner-authored analysis on cybersecurity threats, AI governance, compliance changes, and technology strategy from the Meridian Crest Group team.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="py-20 px-6">
        <div className="max-w-[1240px] mx-auto">
          <SectionHeader
            tag="Featured"
            title={<>Latest <span className="text-gradient-gold">Analysis</span></>}
            className="mb-10"
          />
          <div className="grid md:grid-cols-3 gap-5">
            {featured.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <GoldDivider className="mx-6" />

      {/* More Articles */}
      {remaining.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-[1240px] mx-auto">
            <SectionHeader
              tag="More Articles"
              title="Recent Publications"
              className="mb-10"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {remaining.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="py-20 px-6">
        <div className="max-w-[1240px] mx-auto">
          <div className="card p-10 md:p-14 text-center bg-navy-800/50 border-gold-600/20">
            <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-3">
              — Stay Informed —
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
              MCG Security Intelligence Briefing
            </h2>
            <p className="text-sm text-text-muted max-w-md mx-auto mb-7">
              Monthly threat briefings, compliance updates, and strategic analysis delivered to your inbox. No spam. Unsubscribe anytime.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="#" method="post">
              <input
                type="email"
                placeholder="your@company.com"
                className="input flex-1"
              />
              <button type="submit" className="btn-primary px-6 py-3 text-[0.72rem] whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="text-[0.68rem] text-text-subtle mt-3">
              Join 2,400+ security professionals. No spam.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

// ─── Post Card Component ────────────────────────────────────────────────────
function PostCard({ post }: { post: Pick<Post, "slug" | "title" | "description" | "date" | "category" | "readingTime"> }) {
  const catStyle = CATEGORY_STYLES[post.category] || CATEGORY_STYLES["IT Strategy"];

  return (
    <Link href={`/insights/${post.slug}`} className="group block h-full">
      <article className="card h-full flex flex-col p-6
                          hover:border-gold-400/50 hover:-translate-y-1.5 hover:shadow-gold-lg
                          transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-[0.6rem] font-bold uppercase tracking-wider
                           px-2.5 py-1 rounded-sm border ${catStyle}`}>
            {post.category}
          </span>
          <span className="text-[0.68rem] text-text-subtle">
            {formatDate(post.date, { month: "short", day: "numeric", year: "numeric" })}
          </span>
        </div>

        {/* Content */}
        <h2 className="font-display text-[0.98rem] font-bold text-text-primary leading-snug mb-3
                       group-hover:text-gold-300 transition-colors line-clamp-2">
          {post.title}
        </h2>
        <p className="text-[0.82rem] text-text-muted leading-7 flex-1 line-clamp-3 mb-5">
          {post.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border-gold">
          <span className="text-[0.7rem] text-text-subtle flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            {post.readingTime}
          </span>
          <span className="text-[0.68rem] font-bold uppercase tracking-wider text-gold-400
                           flex items-center gap-1 group-hover:gap-2 transition-all">
            Read <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </article>
    </Link>
  );
}
