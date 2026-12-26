"use client";

import * as React from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Inbox,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

export interface RecommendedAction {
  key: string;
  title: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  count: number;
  targetTab: string;
  ctaLabel: string;
}

interface InboxSummary {
  totalAll: number;
  totalNew: number;
  totalUnread: number;
  pendingResponses: number;
  resolvedCount: number;
  highPriorityCount: number;
  newBySource: Record<string, number>;
}

interface SystemSnapshot {
  health?: {
    api: string;
    dbConnected: boolean;
    dbLatencyMs: number | null;
    emailConfigured: boolean;
  };
  auditLogs?: Array<{
    id: string;
    actor_email: string;
    action: string;
    entity_type: string;
    entity_id: string | null;
    created_at: string;
  }>;
}

interface AdminOverviewPanelProps {
  onNavigateTab: (tab: string) => void;
  inboxSummary: InboxSummary | null;
  onRefreshInbox: () => void;
}

const SEVERITY_BADGE: Record<RecommendedAction["severity"], string> = {
  critical: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
  high: "bg-orange-100 text-[#F15E1C] border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800",
  medium: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  low: "bg-emerald-100 text-[#2E936F] border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
};

export function AdminOverviewPanel({
  onNavigateTab,
  inboxSummary,
  onRefreshInbox,
}: AdminOverviewPanelProps) {
  const [recommendations, setRecommendations] = React.useState<RecommendedAction[]>([]);
  const [system, setSystem] = React.useState<SystemSnapshot | null>(null);
  const [loading, setLoading] = React.useState(true);

  const loadOverviewData = React.useCallback(async () => {
    setLoading(true);
    try {
      const [recRes, sysRes] = await Promise.all([
        fetch("/api/admin/recommendations"),
        fetch("/api/admin/system"),
      ]);
      if (recRes.ok) {
        const recData = await recRes.json();
        setRecommendations(recData.recommendations || []);
      }
      if (sysRes.ok) {
        const sysData = await sysRes.json();
        setSystem(sysData);
      }
    } catch {
      // Keep graceful empty state
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void Promise.resolve().then(() => loadOverviewData());
  }, [loadOverviewData]);

  const dismissRecommendation = async (key: string) => {
    setRecommendations((prev) => prev.filter((r) => r.key !== key));
    try {
      await fetch("/api/admin/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
    } catch {
      // ignore
    }
  };

  const totalNew = inboxSummary?.totalNew ?? 0;
  const totalUnread = inboxSummary?.totalUnread ?? 0;
  const pendingResponses = inboxSummary?.pendingResponses ?? 0;
  const totalAll = inboxSummary?.totalAll ?? 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7D7B0]/50 dark:bg-[#F15E1C]/15 text-[#F15E1C] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Operations Control Center
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#16221D] dark:text-white tracking-tight">
            Executive Overview
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            Live operational telemetry across website content, unified submissions, recruitment, and system health.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            loadOverviewData();
            onRefreshInbox();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-800 text-sm font-semibold text-[#16221D] dark:text-white hover:border-[#F15E1C] transition-colors self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-[#F15E1C]" : ""}`} />
          Refresh Telemetry
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab("inbox")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 shadow-sm hover:border-[#F15E1C] transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#F15E1C]/10 text-[#F15E1C] flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
            {totalNew > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-extrabold tracking-wide shadow-sm">
                NEW {totalNew}
              </span>
            )}
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            New Submissions
          </p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-3xl font-extrabold text-[#16221D] dark:text-white">{totalNew}</span>
            <span className="text-xs font-semibold text-[#F15E1C] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
              Open Inbox <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("inbox")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 shadow-sm hover:border-[#2E936F] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-neutral-500">{totalUnread} unread</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Pending Responses
          </p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-3xl font-extrabold text-[#16221D] dark:text-white">{pendingResponses}</span>
            <span className="text-xs text-neutral-500">{totalAll} total</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("recruitment")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 shadow-sm hover:border-[#2E936F] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#2E936F]/10 text-[#2E936F] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            {(inboxSummary?.newBySource?.careers ?? 0) > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-bold">
                NEW {inboxSummary?.newBySource?.careers}
              </span>
            )}
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            High Priority Items
          </p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-3xl font-extrabold text-[#16221D] dark:text-white">
              {inboxSummary?.highPriorityCount ?? 0}
            </span>
            <span className="text-xs text-[#2E936F] font-semibold">
              {inboxSummary?.resolvedCount ?? 0} resolved
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("system-health")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 shadow-sm hover:border-[#2E936F] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {system?.health?.dbConnected ? "Connected" : "Checking"}
            </span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Supabase & API Health
          </p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-extrabold text-[#16221D] dark:text-white">
              {system?.health?.dbLatencyMs != null ? `${system.health.dbLatencyMs} ms` : "Operational"}
            </span>
            <span className="text-xs text-neutral-500">
              SMTP {system?.health?.emailConfigured ? "Ready" : "Pending"}
            </span>
          </div>
        </button>
      </div>

      {/* Main Split: Recommended Actions + Source Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <Bell className="w-5 h-5 text-[#F15E1C]" />
              <h3 className="text-lg font-bold text-[#16221D] dark:text-white">Recommended Actions</h3>
            </div>
            <span className="text-xs font-semibold text-neutral-500">
              {recommendations.length} active
            </span>
          </div>

          {recommendations.length === 0 ? (
            <div className="py-10 text-center rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-dashed border-[#F7D7B0] dark:border-neutral-800">
              <CheckCircle2 className="w-8 h-8 text-[#2E936F] mx-auto mb-2" />
              <p className="text-sm font-semibold text-[#16221D] dark:text-white">
                All caught up!
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                No pending operational alerts or overdue responses right now.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.key}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase border ${SEVERITY_BADGE[rec.severity]}`}
                      >
                        {rec.severity}
                      </span>
                      <h4 className="text-sm font-bold text-[#16221D] dark:text-white">
                        {rec.title}
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      {rec.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigateTab(rec.targetTab)}
                      className="px-3.5 py-2 rounded-lg bg-[#F15E1C] hover:bg-[#d84d0e] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                    >
                      {rec.ctaLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => dismissRecommendation(rec.key)}
                      title="Dismiss recommendation"
                      className="p-2 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-200/50 dark:hover:bg-neutral-800 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Source Breakdown + Audit Activity */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 shadow-sm">
            <h3 className="text-base font-bold text-[#16221D] dark:text-white mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#F15E1C]" />
              New Submissions by Source
            </h3>
            <div className="space-y-2.5">
              {[
                { key: "chatbot", label: "Chatbot Queries" },
                { key: "contact", label: "Contact Forms" },
                { key: "demo", label: "Demo Requests" },
                { key: "product", label: "Product Inquiries" },
                { key: "waitlist", label: "Waitlist" },
                { key: "careers", label: "Careers Applications" },
              ].map((src) => {
                const count = inboxSummary?.newBySource?.[src.key] ?? 0;
                return (
                  <button
                    key={src.key}
                    type="button"
                    onClick={() => onNavigateTab("inbox")}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 hover:border-[#F15E1C] border border-transparent text-left transition-colors"
                  >
                    <span className="text-xs font-semibold text-[#16221D] dark:text-neutral-200">
                      {src.label}
                    </span>
                    {count > 0 ? (
                      <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-bold">
                        NEW {count}
                      </span>
                    ) : (
                      <span className="text-xs text-neutral-400">0</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-[#16221D] dark:text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#2E936F]" />
                Recent Admin Activity
              </h3>
              <button
                type="button"
                onClick={() => onNavigateTab("system-health")}
                className="text-xs font-semibold text-[#F15E1C] hover:underline"
              >
                View all
              </button>
            </div>
            <div className="space-y-2.5 max-h-56 overflow-y-auto">
              {(system?.auditLogs || []).slice(0, 6).map((log) => (
                <div
                  key={log.id}
                  className="text-xs p-2.5 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/50 dark:border-neutral-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#16221D] dark:text-white truncate">
                      {log.action}
                    </span>
                    <span className="text-[10px] text-neutral-400 shrink-0">
                      {new Date(log.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                    {log.actor_email} · {log.entity_type}
                  </p>
                </div>
              ))}
              {(!system?.auditLogs || system.auditLogs.length === 0) && (
                <p className="text-xs text-neutral-500 py-4 text-center">
                  No recent audit events recorded.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
