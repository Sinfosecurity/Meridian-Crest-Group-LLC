"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, ChevronDown, Shield, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  {
    label: "Services",
    href:  "/services/it-consulting",
    dropdown: [
      { label: "IT Consulting & Managed Services", href: "/services/it-consulting" },
      { label: "Cybersecurity Advisory",            href: "/services/cybersecurity" },
      { label: "AI & Third-Party Risk",             href: "/services/ai-risk" },
    ],
  },
  { label: "Industries", href: "/#industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About",       href: "/#why" },
  { label: "Insights",    href: "/insights" },
];

export function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeDD,   setActiveDD]   = useState<string | null>(null);
  const pathname = usePathname();
  const { data: session } = useSession();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href.split("/#")[0] + "/");

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-400 px-4 sm:px-6",
          scrolled && "bg-navy-900/96 backdrop-blur-xl border-b border-border-gold shadow-card",
        )}
        aria-label="Main navigation"
      >
        <div className="max-w-[1240px] mx-auto flex items-center justify-between h-[74px] gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group" aria-label="Meridian Crest Group home">
            <MCGLogoMark />
            <div>
              <p className="font-display text-[0.92rem] font-bold text-gold-400 tracking-[0.14em] leading-tight">
                MERIDIAN CREST
              </p>
              <p className="text-[0.5rem] font-normal text-text-muted tracking-[0.26em] uppercase">
                GROUP LLC
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) =>
              link.dropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setActiveDD(link.label)}
                  onMouseLeave={() => setActiveDD(null)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 text-[0.75rem] font-medium tracking-[0.08em] uppercase",
                      "transition-colors duration-200 pb-0.5",
                      isActive(link.href) ? "text-gold-400" : "text-text-muted hover:text-gold-400",
                    )}
                  >
                    {link.label}
                    <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", activeDD === link.label && "rotate-180")} />
                  </button>

                  {/* Dropdown */}
                  {activeDD === link.label && (
                    <div className="absolute top-full left-0 mt-2 w-72 bg-navy-800 border border-border-gold rounded shadow-card-hover py-1.5">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-2.5 text-xs text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-[0.75rem] font-medium tracking-[0.08em] uppercase",
                    "relative pb-0.5 transition-colors duration-200",
                    "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gold-400",
                    "after:transition-transform after:duration-300",
                    isActive(link.href)
                      ? "text-gold-400 after:scale-x-100"
                      : "text-text-muted hover:text-gold-400 after:scale-x-0 hover:after:scale-x-100",
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA Row */}
          <div className="hidden lg:flex items-center gap-3">
            {session ? (
              <div className="flex items-center gap-3">
                <Link href="/portal/dashboard">
                  <Button variant="outline" size="sm" leftIcon={<LayoutDashboard className="w-3.5 h-3.5" />}>
                    Portal
                  </Button>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-text-subtle hover:text-text-muted transition-colors"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Link href="/portal/login">
                  <Button variant="ghost" size="sm" leftIcon={<Shield className="w-3.5 h-3.5" />}>
                    Client Portal
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="primary" size="sm">Get Assessment</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden text-text-muted hover:text-text-primary p-1 transition-colors"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-navy-900/98 backdrop-blur-xl pt-[74px]">
          <div className="px-6 py-6 flex flex-col gap-1 overflow-y-auto h-full">
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className={cn(
                    "block py-3 text-sm font-medium tracking-wider uppercase",
                    "border-b border-border-gold transition-colors",
                    isActive(link.href) ? "text-gold-400" : "text-text-muted",
                  )}
                >
                  {link.label}
                </Link>
                {link.dropdown?.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-2 pl-4 text-xs text-text-subtle hover:text-text-muted transition-colors"
                  >
                    → {item.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="flex flex-col gap-3 mt-6">
              <Link href="/contact" className="w-full">
                <Button variant="primary" size="lg" className="w-full justify-center">
                  Schedule a Risk Assessment
                </Button>
              </Link>
              <Link href="/portal/login" className="w-full">
                <Button variant="outline" size="lg" className="w-full justify-center">
                  Client Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Inline SVG logo mark
function MCGLogoMark() {
  return (
    <svg width="38" height="44" viewBox="0 0 100 115" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nav-gold" x1="0" y1="0" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A6E2A" />
          <stop offset="45%" stopColor="#D4A843" />
          <stop offset="100%" stopColor="#F0C96A" />
        </linearGradient>
      </defs>
      <path d="M50 5L88 20L88 62Q88 92 50 108Q12 92 12 62L12 20Z"
        fill="#0B1128" stroke="url(#nav-gold)" strokeWidth="2.2" />
      <circle cx="50" cy="64" r="21" stroke="url(#nav-gold)" strokeWidth="1.4" fill="none" />
      <ellipse cx="50" cy="64" rx="11" ry="21" stroke="url(#nav-gold)" strokeWidth="1.4" fill="none" />
      <line x1="29" y1="57" x2="71" y2="57" stroke="url(#nav-gold)" strokeWidth="1.4" />
      <line x1="29" y1="71" x2="71" y2="71" stroke="url(#nav-gold)" strokeWidth="1.4" />
      <path d="M36 56L50 32L64 56" stroke="url(#nav-gold)" strokeWidth="1.8" fill="none" />
      <path d="M41 56L50 40L59 56" fill="url(#nav-gold)" opacity={0.9} />
      <circle cx="31" cy="22" r="2.5" fill="#D4A843" />
      <circle cx="50" cy="15" r="2.5" fill="#D4A843" />
      <circle cx="69" cy="22" r="2.5" fill="#D4A843" />
      <line x1="33.2" y1="21.2" x2="47.5" y2="16" stroke="#D4A843" strokeWidth={0.9} opacity={0.7} />
      <line x1="52.5" y1="16" x2="66.8" y2="21.2" stroke="#D4A843" strokeWidth={0.9} opacity={0.7} />
    </svg>
  );
}
