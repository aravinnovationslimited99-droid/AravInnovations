"use client";

import * as React from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Send,
  UserCheck,
  X,
} from "lucide-react";

export interface UnifiedInboxItem {
  id: string;
  originTable: "submissions" | "recruitment_applications";
  referenceCode: string;
  source: string;
  sourceLabel: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  messagePreview: string;
  status: string;
  priority: "low" | "normal" | "high" | "urgent";
  isRead: boolean;
  isNew: boolean;
  assignedTo: string | null;
  respondedAt: string | null;
  resolvedAt: string | null;
  internalNotes: Array<{ author: string; note: string; created_at: string }>;
  createdAt: string;
  payload: Record<string, unknown>;
}

export interface InboxSummary {
  totalAll: number;
  totalNew: number;
  totalUnread: number;
  pendingResponses: number;
  resolvedCount: number;
  highPriorityCount: number;
  newBySource: Record<string, number>;
}

interface UnifiedInboxPanelProps {
  onSummaryChange?: (summary: InboxSummary) => void;
}

const SOURCE_TABS = [
  { id: "all", label: "All Submissions" },
  { id: "chatbot", label: "Chatbot" },
  { id: "contact", label: "Contact Form" },
  { id: "demo", label: "Demo Requests" },
  { id: "general", label: "General Inquiries" },
  { id: "product", label: "Product Inquiries" },
  { id: "waitlist", label: "Waitlist" },
  { id: "careers", label: "Recruitment" },
];

const SOURCE_BADGE_STYLES: Record<string, string> = {
  CHATBOT: "bg-orange-100 text-[#F15E1C] border-orange-200",
  "CONTACT FORM": "bg-emerald-100 text-[#2E936F] border-emerald-200",
  "DEMO REQUEST": "bg-amber-100 text-amber-800 border-amber-200",
  "GENERAL INQUIRY": "bg-stone-100 text-stone-700 border-stone-200",
  "PRODUCT INQUIRY": "bg-teal-100 text-teal-800 border-teal-200",
  WAITLIST: "bg-yellow-100 text-yellow-800 border-yellow-200",
  "CAREERS APPLICATION": "bg-green-100 text-[#16221D] border-green-300",
};

const PRIORITY_STYLES: Record<string, string> = {
  urgent: "bg-red-100 text-red-700",
  high: "bg-orange-100 text-[#F15E1C]",
  normal: "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
  low: "bg-emerald-50 text-[#2E936F]",
};

export function UnifiedInboxPanel({ onSummaryChange }: UnifiedInboxPanelProps) {
  const [items, setItems] = React.useState<UnifiedInboxItem[]>([]);
  const [summary, setSummary] = React.useState<InboxSummary | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [sourceFilter, setSourceFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [priorityFilter, setPriorityFilter] = React.useState("all");
  const [readFilter, setReadFilter] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedItem, setSelectedItem] = React.useState<UnifiedInboxItem | null>(null);
  const [noteInput, setNoteInput] = React.useState("");
  const [assignInput, setAssignInput] = React.useState("");
  const [actionBusy, setActionBusy] = React.useState(false);

  const fetchInbox = React.useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (sourceFilter !== "all") params.set("source", sourceFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (priorityFilter !== "all") params.set("priority", priorityFilter);
      if (readFilter !== "all") params.set("read", readFilter);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());

      const res = await fetch(`/api/admin/inbox?${params.toString()}`);
      if (!res.ok) return;
      const data = await res.json();
      setItems(data.items || []);
      if (data.summary) {
        setSummary(data.summary);
        onSummaryChange?.(data.summary);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [sourceFilter, statusFilter, priorityFilter, readFilter, searchQuery, onSummaryChange]);

  React.useEffect(() => {
    const t = setTimeout(fetchInbox, 150);
    return () => clearTimeout(t);
  }, [fetchInbox]);

  const performAction = async (
    item: UnifiedInboxItem,
    action: string,
    extra?: { assignedTo?: string; priority?: string; status?: string; note?: string }
  ) => {
    setActionBusy(true);
    try {
      const res = await fetch(`/api/admin/inbox/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originTable: item.originTable,
          action,
          ...extra,
        }),
      });
      if (res.ok) {
        await fetchInbox();
        if (selectedItem && selectedItem.id === item.id) {
          setSelectedItem((prev) => {
            if (!prev) return null;
            const next = { ...prev };
            if (action === "markRead") {
              next.isRead = true;
              next.isNew = false;
            } else if (action === "markUnread") {
              next.isRead = false;
            } else if (action === "assign" && extra?.assignedTo !== undefined) {
              next.assignedTo = extra.assignedTo;
            } else if (action === "priority" && extra?.priority) {
              next.priority = extra.priority as UnifiedInboxItem["priority"];
            } else if (action === "status" && extra?.status) {
              next.status = extra.status;
            } else if (action === "recordResponse") {
              next.status = "responded";
              next.isRead = true;
              next.isNew = false;
              next.respondedAt = new Date().toISOString();
            } else if (action === "resolve") {
              next.status = "resolved";
              next.isRead = true;
              next.isNew = false;
              next.resolvedAt = new Date().toISOString();
            } else if (action === "addNote" && extra?.note) {
              next.internalNotes = [
                ...(prev.internalNotes || []),
                { author: "Admin", note: extra.note, created_at: new Date().toISOString() },
              ];
            }
            return next;
          });
        }
      }
    } finally {
      setActionBusy(false);
    }
  };

  const openSubmission = (item: UnifiedInboxItem) => {
    setSelectedItem(item);
    setAssignInput(item.assignedTo || "");
    if (!item.isRead) {
      void performAction(item, "markRead");
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-2xl font-bold text-[#16221D] dark:text-white">
              Operations Inbox
            </h2>
            {summary && summary.totalNew > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-extrabold">
                NEW {summary.totalNew}
              </span>
            )}
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
            Unified queue for Chatbot queries, Contact forms, Demo requests, Product inquiries, Waitlist, and Careers applications.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchInbox}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-800 text-sm font-semibold text-[#16221D] dark:text-white hover:border-[#F15E1C] transition-colors self-start"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-[#F15E1C]" : ""}`} />
          Sync Inbox
        </button>
      </div>

      {/* Source Tabs with live NEW count */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {SOURCE_TABS.map((tab) => {
          const active = sourceFilter === tab.id;
          const newCount =
            tab.id === "all"
              ? summary?.totalNew ?? 0
              : summary?.newBySource?.[tab.id] ?? 0;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSourceFilter(tab.id)}
              className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                active
                  ? "bg-[#16221D] text-white border-[#16221D] dark:bg-[#F15E1C] dark:border-[#F15E1C]"
                  : "bg-white dark:bg-neutral-900 text-[#16221D] dark:text-neutral-300 border-[#F7D7B0]/70 dark:border-neutral-800 hover:border-[#F15E1C]"
              }`}
            >
              <span>{tab.label}</span>
              {newCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold leading-none">
                  NEW {newCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white dark:bg-neutral-900 p-3.5 rounded-2xl border border-[#F7D7B0]/70 dark:border-neutral-800">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, email, ref ID..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 text-xs text-[#16221D] dark:text-white focus:outline-none focus:border-[#F15E1C]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 text-xs font-medium text-[#16221D] dark:text-white"
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="in_progress">In Progress</option>
          <option value="responded">Responded</option>
          <option value="resolved">Resolved</option>
          <option value="archived">Archived</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 text-xs font-medium text-[#16221D] dark:text-white"
        >
          <option value="all">All Priorities</option>
          <option value="urgent">Urgent</option>
          <option value="high">High</option>
          <option value="normal">Normal</option>
          <option value="low">Low</option>
        </select>
        <select
          value={readFilter}
          onChange={(e) => setReadFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 text-xs font-medium text-[#16221D] dark:text-white"
        >
          <option value="all">Read & Unread</option>
          <option value="unread">Unread Only</option>
          <option value="read">Read Only</option>
        </select>
      </div>

      {/* List + Detail Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className={`${selectedItem ? "xl:col-span-7" : "xl:col-span-12"} space-y-2.5`}>
          {loading && items.length === 0 ? (
            <div className="p-10 text-center bg-white dark:bg-neutral-900 rounded-2xl border border-[#F7D7B0]/70 dark:border-neutral-800 text-sm text-neutral-500">
              Loading unified submissions...
            </div>
          ) : items.length === 0 ? (
            <div className="p-10 text-center bg-white dark:bg-neutral-900 rounded-2xl border border-[#F7D7B0]/70 dark:border-neutral-800 text-sm text-neutral-500">
              No submissions match the selected filters.
            </div>
          ) : (
            items.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <button
                  key={`${item.originTable}-${item.id}`}
                  type="button"
                  onClick={() => openSubmission(item)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? "bg-[#FEFAF5] dark:bg-neutral-900 border-[#F15E1C] ring-1 ring-[#F15E1C]/30"
                      : !item.isRead
                        ? "bg-white dark:bg-neutral-900 border-[#F15E1C]/50 shadow-sm hover:border-[#F15E1C]"
                        : "bg-white dark:bg-neutral-900 border-[#F7D7B0]/60 dark:border-neutral-800 hover:border-[#F15E1C]/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        {item.isNew && (
                          <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold tracking-wide">
                            NEW
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                            SOURCE_BADGE_STYLES[item.sourceLabel] || "bg-neutral-100 text-neutral-700 border-neutral-200"
                          }`}
                        >
                          {item.sourceLabel}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-400">
                          {item.referenceCode}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                            PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.normal
                          }`}
                        >
                          {item.priority}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-[#16221D] dark:text-white truncate">
                          {item.name}
                        </h4>
                        <span className="text-xs text-neutral-500 truncate">{item.email}</span>
                      </div>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 mt-1">
                        {item.messagePreview || item.subject}
                      </p>
                    </div>
                    <div className="text-right shrink-0 space-y-1">
                      <p className="text-[11px] text-neutral-400">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 capitalize">
                        {item.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Detail Drawer */}
        {selectedItem && (
          <div className="xl:col-span-5 bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-800 rounded-2xl p-5 shadow-md space-y-4 self-start sticky top-20">
            <div className="flex items-start justify-between gap-3 border-b border-[#F7D7B0]/50 dark:border-neutral-800 pb-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                      SOURCE_BADGE_STYLES[selectedItem.sourceLabel] || "bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    {selectedItem.sourceLabel}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">{selectedItem.referenceCode}</span>
                </div>
                <h3 className="text-lg font-bold text-[#16221D] dark:text-white mt-1">
                  {selectedItem.name}
                </h3>
                <p className="text-xs text-neutral-500">{selectedItem.subject}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {selectedItem.email && (
                <a
                  href={`mailto:${selectedItem.email}?subject=Re: ${encodeURIComponent(selectedItem.subject)}`}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/50 dark:border-neutral-800 hover:border-[#F15E1C]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F15E1C]" />
                  <span className="truncate font-medium">{selectedItem.email}</span>
                </a>
              )}
              {selectedItem.phone && (
                <a
                  href={`tel:${selectedItem.phone}`}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/50 dark:border-neutral-800 hover:border-[#2E936F]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#2E936F]" />
                  <span className="truncate font-medium">{selectedItem.phone}</span>
                </a>
              )}
            </div>

            {/* Original Payload / Transcript */}
            <div className="p-3.5 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 space-y-2 max-h-56 overflow-y-auto">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Full Submission Details
              </p>
              <p className="text-xs text-[#16221D] dark:text-neutral-200 whitespace-pre-wrap leading-relaxed">
                {selectedItem.messagePreview}
              </p>
              {typeof selectedItem.payload?.resume_url === "string" && selectedItem.payload.resume_url && (
                <a
                  href={selectedItem.payload.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F15E1C] hover:underline pt-1"
                >
                  View Resume <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {Array.isArray(selectedItem.payload?.conversation_history) && (
                <div className="pt-2 border-t border-[#F7D7B0]/40 space-y-1.5">
                  <p className="text-[10px] font-bold uppercase text-neutral-500">
                    Chatbot Transcript
                  </p>
                  {(selectedItem.payload.conversation_history as Array<{ role?: string; content?: string }>).map(
                    (msg, idx) => (
                      <div key={idx} className="text-[11px] leading-snug">
                        <span className="font-bold capitalize">{msg.role || "user"}: </span>
                        <span className="text-neutral-600 dark:text-neutral-300">{msg.content}</span>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Workflow Controls */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-semibold text-neutral-500 block mb-1">
                  Status
                </label>
                <select
                  disabled={actionBusy}
                  value={selectedItem.status}
                  onChange={(e) => performAction(selectedItem, "status", { status: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs font-semibold"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="responded">Responded</option>
                  <option value="resolved">Resolved</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-neutral-500 block mb-1">
                  Priority
                </label>
                <select
                  disabled={actionBusy}
                  value={selectedItem.priority}
                  onChange={(e) => performAction(selectedItem, "priority", { priority: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs font-semibold"
                >
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Assign */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={assignInput}
                onChange={(e) => setAssignInput(e.target.value)}
                placeholder="Assign to admin email..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
              />
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => performAction(selectedItem, "assign", { assignedTo: assignInput })}
                className="px-3 py-2 rounded-xl bg-[#16221D] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-neutral-800"
              >
                <UserCheck className="w-3.5 h-3.5" />
                Assign
              </button>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => performAction(selectedItem, "recordResponse")}
                className="flex-1 px-3 py-2 rounded-xl bg-[#F15E1C] hover:bg-[#d84d0e] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Mark Responded
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => performAction(selectedItem, "resolve")}
                className="flex-1 px-3 py-2 rounded-xl bg-[#2E936F] hover:bg-[#247759] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Resolve
              </button>
            </div>

            {/* Internal Notes */}
            <div className="space-y-2 pt-2 border-t border-[#F7D7B0]/50 dark:border-neutral-800">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                Internal Notes ({selectedItem.internalNotes?.length || 0})
              </p>
              <div className="space-y-1.5 max-h-28 overflow-y-auto">
                {(selectedItem.internalNotes || []).map((n, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-[#FEFAF5] dark:bg-neutral-950 text-xs">
                    <span className="font-bold text-[#16221D] dark:text-white">{n.author}: </span>
                    <span className="text-neutral-600 dark:text-neutral-300">{n.note}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add internal note..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
                />
                <button
                  type="button"
                  disabled={actionBusy || !noteInput.trim()}
                  onClick={() => {
                    const txt = noteInput.trim();
                    setNoteInput("");
                    void performAction(selectedItem, "addNote", { note: txt });
                  }}
                  className="px-3 py-2 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-bold disabled:opacity-40"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
