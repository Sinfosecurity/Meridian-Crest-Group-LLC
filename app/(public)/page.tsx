import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Cpu, Server, CheckCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, Card, SectionHeader, GoldDivider } from "@/components/ui";
import { getFeaturedPosts, type Post } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Meridian Crest Group LLC | IT Consulting, Cybersecurity & AI Risk",
};

const SERVICES = [
  {
    icon: Server,
    title: "IT Consulting & Managed Services",
    tag: "Infrastructure",
    desc: "Strategic technology advisory and fully managed IT infrastructure. From architecture design to 24/7 NOC monitoring.",
    features: ["IT Strategy & Roadmapping", "Managed Infrastructure & Cloud", "24/7 NOC & Helpdesk", "Digital Transformation"],
    href: "/services/it-consulting",
  },
  {
    icon: Shield,
    title: "Cybersecurity Advisory",
    tag: "Security",
    desc: "Enterprise-grade security operations powered by NIST and MITRE ATT&CK frameworks. Proactive threat hunting and rapid incident response.",
    features: ["SOC-as-a-Service & Threat Hunting", "Penetration Testing & Red Team", "Zero-Trust Architecture", "CMMC · SOC 2 · ISO 27001"],
    href: "/services/cybersecurity",
  },
  {
    icon: Cpu,
    title: "AI & Third-Party Risk Management",
    tag: "AI Risk",
    desc: "Next-generation TPRM powered by AI. Continuously assess vendor ecosystems and automate risk scoring at enterprise scale.",
    features: ["AI-Powered Vendor Assessment", "Continuous Risk Monitoring", "Supply Chain Intelligence", "Regulatory Compliance Automation"],
    href: "/services/ai-risk",
  },
];

const WHY_CARDS = [
  { icon: "🔒", title: "Zero-Trust by Default", desc: "Every engagement begins with a zero-trust posture. We assume breach, verify everything, and grant minimum viable access." },
  { icon: "🌐", title: "Global Threat Intelligence", desc: "Real-time threat feeds and geopolitical risk monitoring integrated into every security operation and vendor assessment." },
  { icon: "🧠", title: "AI-Native Operations", desc: "Machine learning models trained on billions of threat signals power our detection, response, and risk scoring capabilities." },
  { icon: "⚡", title: "Proactive Risk Posture", desc: "We identify vulnerabilities before adversaries do — through continuous red team operations and attack surface monitoring." },
];

const INDUSTRIES = [
  { name: "Federal & State Government",  tags: ["FedRAMP", "CMMC", "FISMA"],   href: "/services/cybersecurity" },
  { name: "Financial Services & Banking", tags: ["SOX", "PCI-DSS", "GLBA"],    href: "/services/cybersecurity" },
  { name: "Enterprise & Fortune 500",    tags: ["ISO 27001", "SOC 2"],         href: "/services/it-consulting" },
  { name: "Healthcare & Life Sciences",  tags: ["HIPAA", "HITECH"],            href: "/services/cybersecurity" },
  { name: "Defense & Intelligence",      tags: ["CMMC L3", "ITAR", "CUI"],     href: "/services/cybersecurity" },
  { name: "Technology & SaaS",           tags: ["SOC 2", "CSA STAR"],          href: "/services/it-consulting" },
];

const CERTS = ["CISSP", "CISM", "CMMC", "ISO 27001", "FedRAMP", "SOC 2", "PCI-DSS", "NIST CSF"];

const STATS = [
  { value: "500+",  label: "Clients Protected"   },
  { value: "99.9%", label: "Uptime SLA"           },
  { value: "<2hr",  label: "Incident Response"    },
  { value: "400+",  label: "Audits Delivered"     },
];

const FALLBACK_POSTS = [
  { slug: "hidden-dangers-ai-vendors", title: "The Hidden Dangers of AI-Powered Third-Party Vendors", category: "AI Risk", date: "2025-03-01", readingTime: "8 min read", description: "As AI becomes embedded in vendor ecosystems, organizations face exponential supply chain risk." },
  { slug: "zero-trust-federal", title: "Zero Trust in Federal Environments: A Practical Implementation Guide", category: "Cybersecurity", date: "2025-02-14", readingTime: "12 min read", description: "OMB M-22-09 mandated zero trust for federal agencies. Here's how we operationalize it beyond checkboxes." },
  { slug: "cmmc-2-final-rule", title: "CMMC 2.0 Final Rule: What Defense Contractors Must Do Now", category: "Compliance", date: "2025-01-22", readingTime: "10 min read", description: "A practitioner's breakdown of Level 2 and Level 3 requirements for the finalized CMMC 2.0 rule." },
];

export default async function HomePage() {
  type HomePost = Pick<Post, "slug" | "title" | "description" | "date" | "category" | "readingTime">;
  let posts: HomePost[] = [];
  try { posts = getFeaturedPosts(3); } catch { posts = FALLBACK_POSTS; }
  if (posts.length === 0) posts = FALLBACK_POSTS;

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-[74px] px-6 overflow-hidden bg-hero">
        <div className="circuit-overlay" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] opacity-[0.04]
                        bg-gold-400 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-[1240px] mx-auto w-full relative grid lg:grid-cols-2 gap-16 items-center py-16">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-gold-400/8 border border-gold-400/25
                            px-4 py-1.5 rounded-sm mb-7 animate-float-in">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-[pulseGold_2s_ease-in-out_infinite]" />
              <span className="text-[0.68rem] font-bold tracking-[0.22em] uppercase text-gold-400">
                IT Consulting · Cybersecurity · AI Risk
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl xl:text-6xl font-bold text-text-primary
                           leading-[1.06] mb-5 animate-float-in animation-delay-100">
              Securing the Future<br/>of Your{" "}
              <span className="text-gradient-gold">Enterprise</span>
            </h1>

            <p className="text-[0.95rem] text-text-muted leading-[1.9] max-w-[520px] mb-8
                          animate-float-in animation-delay-200">
              Meridian Crest Group delivers elite IT consulting, advanced cybersecurity, and AI-driven Third-Party Risk Management — engineered for organizations where compromise is not an option.
            </p>

            <div className="flex flex-wrap gap-3 mb-10 animate-float-in animation-delay-300">
              <Link href="/contact">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Schedule a Risk Assessment
                </Button>
              </Link>
              <Link href="#services">
                <Button variant="outline" size="lg">Explore Services</Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 pt-6 border-t border-gold-400/12
                            animate-float-in animation-delay-400">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display text-xl font-bold text-gold-400">{value}</p>
                  <p className="text-[0.65rem] font-bold tracking-[0.12em] uppercase text-text-muted mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Globe Visual */}
          <div className="hidden lg:flex items-center justify-center relative h-[420px] animate-float-in animation-delay-500">
            {/* Rings */}
            {[280, 360, 420].map((size, i) => (
              <div key={size} className="absolute border border-gold-400/10 rounded-full"
                   style={{ width: size, height: size,
                            animation: `rotateSlow ${30 + i * 15}s linear infinite ${i % 2 ? "reverse" : ""}` }} />
            ))}
            {/* Globe SVG */}
            <svg width="220" height="220" viewBox="0 0 220 220" className="relative z-10">
              <defs>
                <radialGradient id="hbg" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#14203A"/><stop offset="100%" stopColor="#07091A"/>
                </radialGradient>
                <linearGradient id="hg" x1="0" y1="0" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9A6E2A"/><stop offset="50%" stopColor="#D4A843"/>
                  <stop offset="100%" stopColor="#F0C96A"/>
                </linearGradient>
              </defs>
              <circle cx="110" cy="110" r="100" fill="url(#hbg)" stroke="url(#hg)" strokeWidth="1.5"/>
              <ellipse cx="110" cy="110" rx="55" ry="100" stroke="url(#hg)" strokeWidth="1.2" fill="none"/>
              <ellipse cx="110" cy="110" rx="100" ry="38" stroke="url(#hg)" strokeWidth="1" fill="none"/>
              <ellipse cx="110" cy="110" rx="100" ry="65" stroke="url(#hg)" strokeWidth=".7" fill="none" opacity=".5"/>
              <path d="M60 88L110 50L160 88" stroke="url(#hg)" strokeWidth="2.2" fill="none"/>
              <path d="M78 88L110 60L142 88" fill="url(#hg)" opacity=".9"/>
              {/* Orbit dot */}
              <g style={{ transformOrigin: "110px 110px", animation: "rotateSlow 8s linear infinite" }}>
                <circle cx="110" cy="10" r="4" fill="#F0C96A" opacity=".9"/>
                <circle cx="110" cy="10" r="8" fill="rgba(240,201,106,.2)"/>
              </g>
              {[{ cx:38,cy:80 },{ cx:182,cy:80 },{ cx:38,cy:140 },{ cx:182,cy:140 }].map(({cx,cy}) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="#D4A843" opacity=".7">
                  <animate attributeName="opacity" values=".7;1;.7" dur="2s" repeatCount="indefinite"/>
                </circle>
              ))}
            </svg>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
          <span className="text-[0.6rem] tracking-[0.2em] uppercase text-text-subtle opacity-60">Scroll</span>
          <div className="w-px h-9 bg-gradient-to-b from-gold-400 to-transparent animate-[scrollDot_2.5s_ease-in-out_infinite]" />
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────────────────── */}
      <section id="services" className="py-24 px-6 relative
                                        bg-gradient-to-b from-bg-primary to-bg-secondary">
        <div className="circuit-overlay opacity-[0.04]" />
        <div className="max-w-[1240px] mx-auto relative">
          <SectionHeader
            tag="Our Capabilities"
            title={<>Three Pillars of <span className="text-gradient-gold">Excellence</span></>}
            subtitle="Integrated services engineered for resilience, compliance, and competitive advantage in today's evolving threat landscape."
            center
            className="mb-14"
          />
          <div className="grid md:grid-cols-3 gap-5">
            {SERVICES.map(({ icon: Icon, title, tag, desc, features, href }) => (
              <Card key={title} hover className="group flex flex-col p-7">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 border border-gold-600/30 rounded flex items-center justify-center
                                  text-gold-400 group-hover:border-gold-400/60 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="gold">{tag}</Badge>
                </div>
                <h3 className="font-display text-base font-bold text-text-primary mb-3 leading-snug">{title}</h3>
                <p className="text-[0.83rem] text-text-muted leading-7 mb-5 flex-1">{desc}</p>
                <ul className="flex flex-col gap-2 mb-6">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[0.8rem] text-[#B8C8DC]">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={href}>
                  <Button variant="outline" className="w-full justify-center" rightIcon={<ChevronRight className="w-3.5 h-3.5" />}>
                    Learn More
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY US ────────────────────────────────────────────────────────── */}
      <section id="why" className="py-24 px-6 border-y border-border-gold bg-bg-primary">
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader
              tag="Why Meridian Crest"
              title={<>Built for the <span className="text-gradient-gold">Most Demanding</span> Environments</>}
              subtitle="From federal agencies to Fortune 500 enterprises, Meridian Crest Group has built its reputation on one principle: uncompromising security and operational excellence."
              className="mb-6"
            />
            <p className="text-[0.85rem] text-text-muted leading-8 mb-7">
              Our team of veterans, certified professionals, and AI researchers deliver outcomes — not just reports. We measure success by what changes in your risk posture, not by what we put in a slide deck.
            </p>
            <div className="flex flex-wrap gap-3">
              {CERTS.map((c) => (
                <span key={c} className="text-[0.62rem] font-bold tracking-[0.15em] text-gold-400
                                         border-b border-gold-400/35 pb-px">{c}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {WHY_CARDS.map(({ icon, title, desc }) => (
              <div key={title} className="card p-5 hover:border-gold-400/38 hover:bg-gold-400/[0.04] transition-all">
                <span className="text-xl mb-3 block">{icon}</span>
                <h4 className="font-display text-[0.82rem] font-bold text-text-primary mb-2">{title}</h4>
                <p className="text-[0.78rem] text-text-muted leading-6">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES ─────────────────────────────────────────────────────── */}
      <section id="industries" className="py-24 px-6 bg-gradient-to-b from-bg-primary to-bg-secondary">
        <div className="max-w-[1240px] mx-auto">
          <SectionHeader
            tag="Industries We Serve"
            title={<>Sector-Specific <span className="text-gradient-gold">Expertise</span></>}
            center
            className="mb-12"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {INDUSTRIES.map(({ name, tags, href }) => (
              <Link key={name} href={href}
                    className="group flex items-center gap-4 bg-navy-700/70 border border-border-gold
                               rounded p-4 hover:border-gold-400 hover:bg-gold-400/5
                               hover:translate-x-1 transition-all duration-300">
                <div className="flex-1 min-w-0">
                  <p className="text-[0.88rem] font-semibold text-text-primary mb-1.5 truncate">{name}</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {tags.map((t) => (
                      <span key={t} className="text-[0.58rem] font-bold tracking-[0.1em] text-gold-400
                                               bg-gold-400/8 px-2 py-0.5 rounded-sm">{t}</span>
                    ))}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400/60 group-hover:text-gold-400 flex-shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INSIGHTS ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-bg-primary">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <SectionHeader
              tag="Thought Leadership"
              title={<>Intelligence & <span className="text-gradient-gold">Insights</span></>}
            />
            <Link href="/insights">
              <Button variant="outline" rightIcon={<ChevronRight className="w-3.5 h-3.5" />}>All Articles</Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {posts.map((post) => (
              <Link key={post.slug} href={`/insights/${post.slug}`} className="group block">
                <Card hover className="h-full flex flex-col p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="gold">{post.category}</Badge>
                    <span className="text-[0.68rem] text-text-subtle">
                      {formatDate(post.date, { month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <h3 className="font-display text-[0.98rem] font-bold text-text-primary leading-snug
                                 mb-3 group-hover:text-gold-300 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[0.82rem] text-text-muted leading-7 flex-1 line-clamp-3 mb-4">
                    {post.description}
                  </p>
                  <span className="text-[0.68rem] font-bold uppercase tracking-wider text-gold-400
                                   flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider className="mx-6" />

      {/* ─── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-700/40 via-transparent to-navy-800/40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[300px] bg-gold-400/[0.04] blur-[100px] pointer-events-none rounded-full" />
        <div className="max-w-[720px] mx-auto text-center relative">
          <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-5">
            — Ready to Elevate Your Security Posture? —
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-5">
            Start with a Free<br/><span className="text-gradient-gold">Risk Assessment</span>
          </h2>
          <p className="text-[0.9rem] text-text-muted leading-relaxed mb-8 max-w-lg mx-auto">
            Our senior consultants will analyze your threat surface, compliance gaps, and vendor risk exposure. Discovery sessions typically uncover 12–18 critical findings — at no cost, no obligation.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}
                      className="px-10">
                Schedule Your Assessment
              </Button>
            </Link>
            <a href="tel:+18006247475">
              <Button variant="outline" size="lg">Call Us Now</Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
