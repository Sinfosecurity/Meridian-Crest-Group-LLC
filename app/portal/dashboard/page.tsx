import type { Metadata } from "next";
import {
  Shield, AlertTriangle, CheckCircle, FileText,
  TrendingUp, TrendingDown, Clock, Download, ExternalLink,
  Activity, Lock, Eye
} from "lucide-react";
import { Badge } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard | Client Portal" };

// ─── Mock data (replace with real DB queries) ─────────────────────────────────
const RISK_SCORE  = 72;   // out of 100 — higher = more secure
const RISK_DELTA  = +8;   // change from last month

const METRIC_CARDS = [
  {
    label:  "Overall Risk Score",
    value:  `${RISK_SCORE}/100`,
    delta:  `${RISK_DELTA > 0 ? "+" : ""}${RISK_DELTA} this month`,
    good:   RISK_DELTA > 0,
    icon:   Shield,
    color:  "text-gold-400",
    border: "border-gold-600/30",
  },
  {
    label:  "Open Findings",
    value:  "4",
    delta:  "2 resolved last week",
    good:   true,
    icon:   AlertTriangle,
    color:  "text-gold-400",
    border: "border-gold-600/30",
  },
  {
    label:  "Compliance Coverage",
    value:  "94%",
    delta:  "+3% since last audit",
    good:   true,
    icon:   CheckCircle,
    color:  "text-green-400",
    border: "border-green-500/20",
  },
  {
    label:  "Vendor Risk Alerts",
    value:  "2",
    delta:  "1 critical, 1 high",
    good:   false,
    icon:   Eye,
    color:  "text-gold-400",
    border: "border-gold-600/30",
  },
];

const OPEN_FINDINGS = [
  { id: "F-041", title: "MFA not enforced on 3 admin accounts", severity: "critical", age: "3 days",  status: "In Progress" },
  { id: "F-039", title: "Vendor XYZ missing SOC 2 attestation",  severity: "high",     age: "8 days",  status: "Pending Vendor" },
  { id: "F-037", title: "Unpatched endpoints in Dev environment", severity: "medium",   age: "14 days", status: "Scheduled" },
  { id: "F-035", title: "Expired SSL certificate on internal API",severity: "low",      age: "21 days", status: "Scheduled" },
];

const RECENT_DOCS = [
  { name: "Monthly Security Report — February 2025",  type: "PDF",  date: "2025-03-01", size: "2.4 MB" },
  { name: "CMMC 2.0 Readiness Assessment",            type: "PDF",  date: "2025-02-14", size: "4.1 MB" },
  { name: "Vendor Risk Register Q1 2025",             type: "XLSX", date: "2025-01-31", size: "890 KB" },
  { name: "Penetration Test Executive Summary",       type: "PDF",  date: "2025-01-15", size: "1.8 MB" },
  { name: "Incident Response Playbook — Ransomware",  type: "PDF",  date: "2024-12-20", size: "3.2 MB" },
];

const RECENT_ACTIVITY = [
  { event: "Monthly security report published",     time: "2 hours ago",    icon: FileText    },
  { event: "Vendor XYZ risk alert triggered",       time: "Yesterday",      icon: AlertTriangle },
  { event: "Finding F-041 updated to In Progress",  time: "2 days ago",     icon: Activity    },
  { event: "SOC 2 audit evidence package uploaded", time: "5 days ago",     icon: Lock        },
  { event: "Q1 vendor re-assessments completed",    time: "1 week ago",     icon: CheckCircle },
];

const SEVERITY_STYLES: Record<string, string> = {
  critical: "bg-red-500/10 text-red-400 border-red-500/25",
  high:     "bg-gold-400/10 text-gold-400 border-gold-400/25",
  medium:   "bg-blue-500/10 text-blue-400 border-blue-500/25",
  low:      "bg-white/5 text-text-muted border-white/10",
};

export default function DashboardPage() {
  const today = formatDate(new Date(), { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="max-w-[1200px] mx-auto">

      {/* Page Header */}
      <div className="flex items-start justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-text-primary mb-1">Security Dashboard</h1>
          <p className="text-[0.78rem] text-text-subtle">{today}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-[0.72rem] text-green-400">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            Live monitoring active
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {METRIC_CARDS.map(({ label, value, delta, good, icon: Icon, color, border }) => (
          <div key={label} className={`card p-5 border ${border}`}>
            <div className="flex items-start justify-between mb-3">
              <p className="text-[0.68rem] font-bold uppercase tracking-widest text-text-subtle">{label}</p>
              <Icon className={`w-4 h-4 ${color} flex-shrink-0`} />
            </div>
            <p className={`font-display text-2xl font-bold ${color} mb-1`}>{value}</p>
            <p className={`text-[0.72rem] flex items-center gap-1 ${good ? "text-green-400" : "text-gold-400"}`}>
              {good ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {delta}
            </p>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">

        {/* Left Column */}
        <div className="flex flex-col gap-6">

          {/* Open Findings */}
          <div className="card p-0 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-gold">
              <h2 className="font-display text-sm font-bold text-text-primary">Open Findings</h2>
              <Badge variant="gold">{OPEN_FINDINGS.length} Active</Badge>
            </div>
            <div className="divide-y divide-border-gold/50">
              {OPEN_FINDINGS.map(({ id, title, severity, age, status }) => (
                <div key={id} className="flex items-start gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors">
                  <span className="text-[0.65rem] font-mono text-text-subtle pt-0.5 w-10 flex-shrink-0">{id}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[0.85rem] text-text-primary leading-snug mb-1.5 truncate">{title}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[0.6rem] font-bold uppercase tracking-wider px-2 py-0.5
                                       border rounded-sm ${SEVERITY_STYLES[severity]}`}>
                        {severity}
                      </span>
                      <span className="text-[0.7rem] text-text-subtle flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {age}
                      </span>
                    </div>
                  </div>
                  <span className="text-[0.7rem] text-text-muted flex-shrink-0 pt-0.5 hidden sm:block">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Documents */}
          <div className="card p-0 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-gold">
              <h2 className="font-display text-sm font-bold text-text-primary">Recent Documents</h2>
              <button className="text-[0.72rem] text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1">
                View All <ExternalLink className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-border-gold/50">
              {RECENT_DOCS.map(({ name, type, date, size }) => (
                <div key={name} className="flex items-center gap-4 px-6 py-3.5 hover:bg-white/[0.02] transition-colors group">
                  <div className="w-8 h-8 bg-gold-400/10 border border-gold-600/20 rounded
                                  flex items-center justify-center text-gold-400 flex-shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[0.83rem] text-text-primary truncate leading-snug">{name}</p>
                    <p className="text-[0.68rem] text-text-subtle mt-0.5">
                      {type} · {size} · {formatDate(date, { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                  <button className="text-text-subtle hover:text-gold-400 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">

          {/* Risk Score Gauge */}
          <div className="card p-6 text-center">
            <h2 className="font-display text-sm font-bold text-text-primary mb-5">Security Posture Score</h2>
            <div className="relative w-36 h-36 mx-auto mb-5">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                {/* Track */}
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(212,168,67,0.12)" strokeWidth="10" />
                {/* Progress */}
                <circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke="#D4A843" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(RISK_SCORE / 100) * 314} 314`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold text-gold-400">{RISK_SCORE}</span>
                <span className="text-[0.62rem] text-text-subtle uppercase tracking-wider">Score</span>
              </div>
            </div>
            <div className="flex justify-center gap-6">
              {[
                { label: "Policy",      score: 88 },
                { label: "Technical",   score: 71 },
                { label: "Vendor",      score: 63 },
              ].map(({ label, score }) => (
                <div key={label} className="text-center">
                  <p className="font-display text-base font-bold text-text-primary">{score}</p>
                  <p className="text-[0.62rem] text-text-subtle">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-0 overflow-hidden">
            <div className="px-5 py-4 border-b border-border-gold">
              <h2 className="font-display text-sm font-bold text-text-primary">Recent Activity</h2>
            </div>
            <div className="divide-y divide-border-gold/50">
              {RECENT_ACTIVITY.map(({ event, time, icon: Icon }) => (
                <div key={event} className="flex items-start gap-3 px-5 py-3.5">
                  <Icon className="w-3.5 h-3.5 text-gold-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[0.8rem] text-text-muted leading-snug">{event}</p>
                    <p className="text-[0.68rem] text-text-subtle mt-0.5">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="card p-5 bg-gold-400/5 border-gold-600/30">
            <p className="text-[0.68rem] font-bold uppercase tracking-widest text-gold-400 mb-2">
              Need Assistance?
            </p>
            <p className="text-[0.8rem] text-text-muted leading-6 mb-4">
              Your dedicated security advisor is available Monday–Friday 8AM–7PM ET.
            </p>
            <a
              href="mailto:support@meridiancrestgroup.com"
              className="btn-outline text-[0.7rem] px-4 py-2 inline-flex items-center gap-2"
            >
              Contact Your Advisor
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
