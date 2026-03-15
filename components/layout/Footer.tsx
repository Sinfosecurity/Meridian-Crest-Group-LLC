import Link from "next/link";
import { Shield, Linkedin, Twitter, Github, Mail, Phone, MapPin } from "lucide-react";
import { GoldDivider } from "@/components/ui";

const SERVICES = [
  { label: "IT Consulting",        href: "/services/it-consulting" },
  { label: "Cybersecurity",        href: "/services/cybersecurity" },
  { label: "AI Risk Management",   href: "/services/ai-risk" },
  { label: "Compliance Advisory",  href: "/services/cybersecurity#compliance" },
  { label: "Managed SOC",          href: "/services/cybersecurity#soc" },
];

const COMPANY = [
  { label: "About Us",    href: "/#why" },
  { label: "Leadership",  href: "/about#team" },
  { label: "Careers",     href: "/careers" },
  { label: "Partners",    href: "/partners" },
  { label: "Case Studies",href: "/case-studies" },
];

const RESOURCES = [
  { label: "Insights & Blog",      href: "/insights" },
  { label: "Whitepapers",          href: "/insights?type=whitepaper" },
  { label: "Security Advisories",  href: "/insights?type=advisory" },
  { label: "Client Portal",        href: "/portal/dashboard" },
  { label: "Contact Sales",        href: "/contact" },
];

const CERTIFICATIONS = ["CISSP", "CISM", "CMMC", "ISO 27001", "FedRAMP", "SOC 2", "PCI-DSS", "NIST CSF"];

const SOCIALS = [
  { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { Icon: Twitter,  href: "https://twitter.com",  label: "Twitter" },
  { Icon: Github,   href: "https://github.com",   label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="bg-[#03050C] border-t border-gold-600/10">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-14 pb-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-gold-400" />
              <div>
                <p className="font-display text-[0.88rem] font-bold text-gold-400 tracking-[0.14em]">
                  MERIDIAN CREST
                </p>
                <p className="text-[0.5rem] text-text-subtle tracking-[0.26em] uppercase">GROUP LLC</p>
              </div>
            </div>

            <p className="text-[0.82rem] text-text-muted leading-7 max-w-[280px] mb-5">
              Elite IT consulting, cybersecurity, and AI-driven risk management for organizations that demand excellence.
            </p>

            {/* Socials */}
            <div className="flex gap-2.5">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 border border-gold-600/20 rounded flex items-center justify-center
                             text-text-subtle hover:text-gold-400 hover:border-gold-400/50
                             transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2 mt-5">
              {[
                { Icon: Mail,  text: "contact@meridiancrestgroup.com", href: "mailto:contact@meridiancrestgroup.com" },
                { Icon: Phone, text: "+1 (800) MCG-RISK",             href: "tel:+18006247475" },
                { Icon: MapPin,text: "Washington, DC",                 href: null },
              ].map(({ Icon, text, href }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                  {href ? (
                    <a href={href} className="text-xs text-text-muted hover:text-gold-400 transition-colors">
                      {text}
                    </a>
                  ) : (
                    <span className="text-xs text-text-muted">{text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {[
            { title: "Services",   links: SERVICES  },
            { title: "Company",    links: COMPANY   },
            { title: "Resources",  links: RESOURCES },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-display text-[0.78rem] font-bold tracking-[0.08em] text-text-primary mb-4">
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[0.8rem] text-text-muted hover:text-gold-400 transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <GoldDivider />

        {/* Certifications */}
        <div className="py-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="text-[0.62rem] font-bold tracking-[0.2em] uppercase text-text-subtle">
            Certifications & Frameworks:
          </span>
          {CERTIFICATIONS.map((cert) => (
            <span
              key={cert}
              className="text-[0.62rem] font-bold tracking-[0.15em] text-gold-400
                         border-b border-gold-400/30 pb-px"
            >
              {cert}
            </span>
          ))}
        </div>

        <GoldDivider />

        {/* Bottom */}
        <div className="py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[0.72rem] text-text-subtle">
            © {new Date().getFullYear()} Meridian Crest Group LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Security",         href: "/security" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-[0.72rem] text-text-subtle hover:text-text-muted transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
