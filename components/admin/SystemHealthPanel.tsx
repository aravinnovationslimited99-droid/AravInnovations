"use client";

import * as React from "react";
import {
  Activity,
  CheckCircle2,
  Database,
  Mail,
  RefreshCw,
  Server,
  ShieldAlert,
} from "lucide-react";

interface SystemHealth {
  api: string;
  supabaseConfigured: boolean;
  serviceConfigured: boolean;
  dbConnected: boolean;
  dbLatencyMs: number | null;
  emailConfigured: boolean;
  authMode: string;
}

interface AuditLogItem {
  id: string;
  actor_email: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  created_at: string;
  metadata?: Record<string, unknown>;
}

export function SystemHealthPanel() {
  const [health, setHealth] = React.useState<SystemHealth | null>(null);
  const [logs, setLogs] = React.useState<AuditLogItem[]>([]);
  const [loading, setLoading] = React.useState(true);

  const loadSystem = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/system");
      if (res.ok) {
        const data = await res.json();
        setHealth(data.health || null);
        setLogs(data.auditLogs || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void Promise.resolve().then(() => loadSystem());
  }, [loadSystem]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-[#2E936F]" />
            System Health & Audit Logs
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
            Live diagnostics for APIs, Supabase connectivity, SMTP email delivery, and security audit trail.
          </p>
        </div>
        <button
          type="button"
          onClick={loadSystem}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-800 text-xs font-bold self-start"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-[#F15E1C]" : ""}`} />
          Run Diagnostics
        </button>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800">
          <div className="flex items-center justify-between mb-2">
            <Server className="w-5 h-5 text-[#F15E1C]" />
            <CheckCircle2 className="w-4 h-4 text-[#2E936F]" />
          </div>
          <p className="text-xs text-neutral-500">Next.js API Runtime</p>
          <p className="text-lg font-bold text-[#16221D] dark:text-white mt-0.5 capitalize">
            {health?.api || "Checking..."}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800">
          <div className="flex items-center justify-between mb-2">
            <Database className="w-5 h-5 text-[#2E936F]" />
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                health?.dbConnected ? "bg-[#2E936F]" : "bg-amber-500"
              }`}
            />
          </div>
          <p className="text-xs text-neutral-500">Supabase PostgreSQL</p>
          <p className="text-lg font-bold text-[#16221D] dark:text-white mt-0.5">
            {health?.dbConnected
              ? `Healthy (${health.dbLatencyMs ?? "—"} ms)`
              : "Disconnected"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800">
          <div className="flex items-center justify-between mb-2">
            <Mail className="w-5 h-5 text-[#F15E1C]" />
          </div>
          <p className="text-xs text-neutral-500">Email / SMTP Gateway</p>
          <p className="text-lg font-bold text-[#16221D] dark:text-white mt-0.5">
            {health?.emailConfigured ? "Configured" : "Not Configured"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800">
          <div className="flex items-center justify-between mb-2">
            <ShieldAlert className="w-5 h-5 text-[#2E936F]" />
          </div>
          <p className="text-xs text-neutral-500">Auth Mode</p>
          <p className="text-lg font-bold text-[#16221D] dark:text-white mt-0.5">
            {health?.authMode || "—"}
          </p>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-[#F7D7B0]/50 dark:border-neutral-800">
          <h3 className="text-sm font-bold text-[#16221D] dark:text-white">
            Admin Audit Trail (Latest {logs.length} Events)
          </h3>
        </div>
        <div className="overflow-x-auto max-h-96">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FEFAF5] dark:bg-neutral-950 text-neutral-500 uppercase text-[10px] font-bold sticky top-0">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Actor</th>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Entity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7D7B0]/40 dark:divide-neutral-800">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-2.5 text-neutral-500 whitespace-nowrap">
                    {new Date(log.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-[#16221D] dark:text-white">
                    {log.actor_email}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="px-2 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950/30 text-[#F15E1C] font-bold text-[11px]">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-300 font-mono text-[11px]">
                    {log.entity_type} {log.entity_id ? `· ${log.entity_id}` : ""}
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-neutral-500">
                    No audit logs recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
