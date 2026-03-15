import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getAllPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Clock, Calendar, User, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui";
import { Button } from "@/components/ui/Button";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Not Found" };
  return {
    title:       post.seoTitle || post.title,
    description: post.seoDesc  || post.description,
    authors:     [{ name: post.author }],
    openGraph: {
      title:       post.title,
      description: post.description,
      type:        "article",
      publishedTime: post.date,
      authors:     [post.author],
    },
  };
}

// Fallback article
const FALLBACK_POST = {
  slug: "hidden-dangers-ai-vendors",
  title: "The Hidden Dangers of AI-Powered Third-Party Vendors",
  description: "As AI becomes embedded in vendor ecosystems, organizations face exponential supply chain risk. Our framework for AI-native TPRM assessments and continuous monitoring.",
  date: "2025-03-01",
  author: "Dr. Marcus Webb",
  category: "AI Risk",
  readingTime: "8 min read",
  tags: ["AI Governance", "TPRM", "Supply Chain", "Risk Management"],
  content: `
## The Problem Is Bigger Than You Think

When organizations think about third-party risk, they typically consider traditional vectors: a vendor with poor security controls, an outdated contract without right-to-audit clauses, or a supplier concentrated in a geopolitically unstable region.

What they're increasingly *not* accounting for is the AI systems that now sit inside those vendors — making decisions, processing data, and creating new attack surfaces that didn't exist three years ago.

This isn't hypothetical. In the past 18 months, our TPRM practice has identified AI-related risk findings in **62% of vendor assessments** — and in most cases, the client had no idea their vendor was using AI to process their data.

## What Changes When a Vendor Deploys AI

Traditional vendor risk assessments assume a relatively static system boundary. When you assess Vendor A's security controls, you're mapping a defined set of systems, data flows, and access points.

AI changes this in three important ways:

### 1. Data Boundaries Become Porous

Large language models and AI systems often require training data — and that data frequently includes information sourced from customer inputs. If your vendor is using a commercial AI platform, there's a non-trivial chance your data is being used to train models shared with other customers.

We've found this in enterprise SaaS platforms, contract management tools, and even security products.

### 2. Decision Transparency Drops to Zero

Traditional software has auditable logic. AI systems — particularly deep learning models — are often effectively black boxes. When an AI system makes a consequential decision (credit approval, fraud flagging, access control), the reasoning may be inscrutable. This creates accountability gaps your existing controls weren't designed to address.

### 3. Supply Chain Depth Increases Exponentially

Your vendor's AI system likely depends on:
- A foundation model from a hyperscaler (OpenAI, Anthropic, Google, etc.)
- A fine-tuning or inference infrastructure provider
- Vector database or retrieval providers
- MLOps tooling

Each of these is a fourth-party risk you've never assessed. And each foundation model has its own training data provenance, bias characteristics, and security posture.

## The MCG AI-Native TPRM Framework

After 18 months of building AI risk into our vendor assessment methodology, we've developed a structured approach we call the AI-Native TPRM Framework. It adds four assessment domains to the standard TPRM questionnaire:

### Domain 1: AI System Inventory

Before you can assess AI risk, you need to know what exists. We require vendors to disclose:
- All AI/ML systems involved in processing client data
- The AI vendor stack (foundation model provider, infrastructure, tooling)
- Model versioning and update cadence policies
- Human oversight mechanisms for AI-driven decisions

### Domain 2: Data Governance for AI

Standard data governance questions are insufficient for AI systems. We assess:
- Whether customer data is used in model training (and under what consent framework)
- Retention policies for model inputs and outputs
- Data minimization practices in AI pipelines
- Cross-customer data isolation architecture

### Domain 3: Model Risk Controls

This domain maps to existing model risk management frameworks (OCC 2011-12, SR 11-7) but adapted for modern AI:
- Model validation and testing documentation
- Bias and fairness testing methodology
- Performance degradation monitoring
- Model rollback and incident response procedures

### Domain 4: AI Regulatory Alignment

The regulatory landscape is moving fast. We assess alignment with:
- EU AI Act risk classification (where applicable)
- NIST AI Risk Management Framework (AI RMF)
- FFIEC guidance on AI in financial services
- Emerging SEC disclosure requirements for AI risks

## What We're Finding in Practice

Across our client portfolio, the most common AI-related findings are:

1. **Undisclosed AI use** — vendors have deployed AI into core product functionality without notifying customers (62% of assessments)
2. **No data isolation guarantees** — vendor's AI platform lacks contractual prohibitions on cross-customer training (41%)
3. **No model change notification process** — vendors update underlying AI models without informing customers (78%)
4. **Missing AI incident response playbook** — vendor has no defined process for AI-specific incidents like model poisoning or hallucination-driven errors (83%)

## What You Should Do Today

If your TPRM program doesn't include AI-specific assessment criteria, you're operating with a significant blind spot. Here's a three-step immediate action plan:

1. **Add an AI disclosure clause to all new vendor contracts** — require vendors to notify you within 30 days of deploying AI systems that touch your data
2. **Retrofit your existing questionnaire** — add 8–12 AI-specific questions to your standard vendor assessment covering the domains above
3. **Re-assess your Tier 1 vendors** — prioritize your critical vendors for an out-of-cycle AI risk assessment before your next annual review

Our team can help with all three. If you'd like our standard AI Risk Assessment Questionnaire template, reach out to our team.
  `,
};

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  const data = post ?? (params.slug === "hidden-dangers-ai-vendors" ? FALLBACK_POST : null);

  if (!data) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-14 px-6 overflow-hidden
                          bg-gradient-to-br from-[#050810] via-[#0A1028] to-[#070B18]">
        <div className="circuit-overlay" />
        <div className="max-w-[1240px] mx-auto relative">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-[0.75rem] text-text-muted
                       hover:text-gold-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Insights
          </Link>

          <div className="flex flex-wrap gap-2 mb-5">
            <Badge variant="gold">{data.category}</Badge>
            {data.tags?.map((tag) => (
              <Badge key={tag} variant="muted">{tag}</Badge>
            ))}
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary
                         leading-tight mb-6 max-w-3xl">
            {data.title}
          </h1>

          <p className="text-[0.92rem] text-text-muted leading-relaxed max-w-2xl mb-7">
            {data.description}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-[0.75rem] text-text-muted">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-gold-600" />
              {data.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold-600" />
              {formatDate(data.date, { month: "long", day: "numeric", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold-600" />
              {data.readingTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article */}
      <section className="py-16 px-6">
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-[1fr_280px] gap-16">

          {/* Body */}
          <article className="prose-mcg min-w-0">
            <MDXRemote source={data.content} />
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Author Card */}
            <div className="card p-5">
              <p className="text-[0.65rem] font-bold uppercase tracking-widest text-text-subtle mb-3">Author</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold-400/15 border border-gold-600/30 rounded
                                flex items-center justify-center text-gold-400 font-display font-bold text-sm">
                  {data.author[0]}
                </div>
                <div>
                  <p className="text-[0.85rem] font-semibold text-text-primary">{data.author}</p>
                  <p className="text-[0.7rem] text-text-subtle">Meridian Crest Group</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="card p-5 bg-gold-400/5 border-gold-600/30">
              <p className="text-[0.68rem] font-bold uppercase tracking-widest text-gold-400 mb-2">
                Expert Consultation
              </p>
              <p className="text-[0.8rem] text-text-muted leading-6 mb-4">
                Discuss how this topic applies to your organization.
              </p>
              <Link href="/contact">
                <Button variant="primary" size="sm" className="w-full justify-center">
                  Talk to an Expert
                </Button>
              </Link>
            </div>

            {/* Category */}
            <div className="card p-5">
              <p className="text-[0.65rem] font-bold uppercase tracking-widest text-text-subtle mb-3">Category</p>
              <Link href={`/insights?category=${data.category}`}>
                <Badge variant="gold">{data.category}</Badge>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Next Article CTA */}
      <section className="py-14 px-6 border-t border-border-gold">
        <div className="max-w-[1240px] mx-auto flex items-center justify-between flex-wrap gap-4">
          <Link href="/insights">
            <Button variant="ghost" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              All Articles
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Speak With Our Team
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
