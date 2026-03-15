"use client";

import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard, FileText, Shield, BarChart3,
  Settings, LogOut, Bell, ChevronRight, Menu, X, Users
} from "lucide-react";
import { cn } from "@/lib/utils";

const SIDEBAR_LINKS = [
  { icon: LayoutDashboard, label: "Dashboard",       href: "/portal/dashboard" },
  { icon: Shield,          label: "Security Reports", href: "/portal/reports" },
  { icon: BarChart3,       label: "Risk Dashboard",   href: "/portal/risk" },
  { icon: FileText,        label: "Documents",         href: "/portal/documents" },
  { icon: Users,           label: "Team Access",       href: "/portal/team" },
  { icon: Settings,        label: "Settings",          href: "/portal/settings" },
];

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router   = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Auth guard — redirect unauthenticated users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(`/portal/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [status, router, pathname]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (status === "unauthenticated") return null;

  return (
    <div className="min-h-screen bg-bg-primary flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[240px] bg-navy-800 border-r border-border-gold",
          "flex flex-col transition-transform duration-300",
          "lg:translate-x-0 lg:static lg:z-auto",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-[65px] px-5 border-b border-border-gold">
          <Link href="/" className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-gold-400" />
            <div>
              <p className="font-display text-[0.72rem] font-bold text-gold-400 tracking-[0.1em]">MERIDIAN CREST</p>
              <p className="text-[0.45rem] text-text-subtle tracking-[0.2em] uppercase">Client Portal</p>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-text-subtle hover:text-text-muted"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Badge */}
        <div className="mx-4 mt-4 p-3 bg-gold-400/5 border border-gold-600/20 rounded">
          <p className="text-[0.78rem] font-semibold text-text-primary truncate">
            {session?.user?.name ?? "Client User"}
          </p>
          <p className="text-[0.65rem] text-text-subtle truncate mt-0.5">
            {session?.user?.company ?? session?.user?.email}
          </p>
          <span className="inline-flex items-center gap-1 mt-1.5 px-1.5 py-0.5 bg-gold-400/10
                           text-gold-400 text-[0.55rem] font-bold tracking-widest uppercase rounded-sm">
            {session?.user?.role ?? "client"}
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {SIDEBAR_LINKS.map(({ icon: Icon, label, href }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded text-[0.82rem]",
                  "transition-all duration-200 group",
                  active
                    ? "text-gold-400 bg-gold-400/8 border-l-2 border-gold-400 pl-[10px]"
                    : "text-text-muted hover:text-text-primary hover:bg-white/5",
                )}
              >
                <Icon className={cn("w-4 h-4 flex-shrink-0", active ? "text-gold-400" : "text-text-subtle group-hover:text-text-muted")} />
                {label}
                {active && <ChevronRight className="w-3 h-3 ml-auto text-gold-400/60" />}
              </Link>
            );
          })}
        </nav>

        {/* Sign Out */}
        <div className="p-4 border-t border-border-gold">
          <button
            onClick={() => signOut({ callbackUrl: "/portal/login" })}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded text-[0.82rem]
                       text-text-muted hover:text-red-400 hover:bg-red-500/5 transition-all duration-200"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Top Bar */}
        <header className="h-[65px] bg-navy-800 border-b border-border-gold
                           flex items-center justify-between px-5 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-text-muted hover:text-text-primary transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <p className="text-[0.72rem] text-text-subtle">
                {SIDEBAR_LINKS.find((l) => pathname.startsWith(l.href))?.label ?? "Portal"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <button className="relative text-text-muted hover:text-text-primary transition-colors p-1">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-gold-400 rounded-full" />
            </button>

            {/* Avatar */}
            <div className="w-8 h-8 bg-gold-400/15 border border-gold-600/30 rounded
                            flex items-center justify-center text-gold-400 text-[0.7rem] font-bold">
              {session?.user?.name?.[0]?.toUpperCase() ?? "U"}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
