import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, hasAdminPermission } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import { getSubmissionsAsync } from "@/lib/submissions";

export type InboxSourceCategory =
  | "chatbot"
  | "contact"
  | "demo"
  | "general"
  | "product"
  | "waitlist"
  | "careers";

export interface UnifiedInboxItem {
  id: string;
  originTable: "submissions" | "recruitment_applications";
  referenceCode: string;
  source: InboxSourceCategory;
  sourceLabel: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  subject: string;
  messagePreview: string;
  receivedAt: string;
  status: string;
  priority: "low" | "normal" | "high" | "urgent";
  isRead: boolean;
  isNew: boolean;
  assignedTo: string | null;
  respondedAt: string | null;
  respondedBy: string | null;
  resolvedAt: string | null;
  internalNotes: Array<{
    id: string;
    author: string;
    note: string;
    createdAt: string;
  }>;
  raw: Record<string, unknown>;
}

function classifySubmissionSource(rawSource?: string, service?: string): {
  category: InboxSourceCategory;
  label: string;
} {
  const s = String(rawSource || "").toLowerCase();
  const svc = String(service || "").toLowerCase();
  if (s.includes("chatbot") || s.includes("chat")) {
    return { category: "chatbot", label: "CHATBOT" };
  }
  if (s.includes("demo") || svc.includes("demo")) {
    return { category: "demo", label: "DEMO REQUEST" };
  }
  if (s.includes("waitlist")) {
    return { category: "waitlist", label: "WAITLIST" };
  }
  if (s.includes("product")) {
    return { category: "product", label: "PRODUCT INQUIRY" };
  }
  if (s.includes("general")) {
    return { category: "general", label: "GENERAL INQUIRY" };
  }
  return { category: "contact", label: "CONTACT FORM" };
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "inbox.read")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sp = request.nextUrl.searchParams;
  const sourceFilter = sp.get("source") || "all";
  const statusFilter = sp.get("status") || "all";
  const priorityFilter = sp.get("priority") || "all";
  const readFilter = sp.get("read") || "all";
  const assignedFilter = sp.get("assigned_to") || "all";
  const q = (sp.get("q") || "").trim().toLowerCase();
  const page = Math.max(1, Number(sp.get("page") || 1));
  const pageSize = Math.min(50, Math.max(5, Number(sp.get("pageSize") || 20)));

  const items: UnifiedInboxItem[] = [];

  // 1. Load public.submissions (handles Supabase + local fallback seamlessly)
  const rawSubs = await getSubmissionsAsync();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  for (const sub of rawSubs as any[]) {
    const { category, label } = classifySubmissionSource(sub.source, sub.service);
    const isRead = Boolean(sub.is_read) || (sub.status && sub.status !== "new");
    const isNew = !Boolean(sub.is_read) && (sub.status === "new" || !sub.status);

    items.push({
      id: sub.id,
      originTable: "submissions",
      referenceCode:
        sub.reference_code || `ARV-${String(sub.id).slice(-6).toUpperCase()}`,
      source: category,
      sourceLabel: label,
      name: sub.name || "Website Visitor",
      email: sub.email || "",
      company: sub.company || undefined,
      phone: sub.phone || undefined,
      subject: sub.service || sub.industry || label,
      messagePreview: sub.requirement || sub.original_query || sub.originalQuery || "",
      receivedAt: sub.submitted_at || sub.submittedAt || sub.created_at || new Date().toISOString(),
      status: sub.status || "new",
      priority: sub.priority || "normal",
      isRead,
      isNew,
      assignedTo: sub.assigned_to || null,
      respondedAt: sub.responded_at || null,
      respondedBy: sub.responded_by || null,
      resolvedAt: sub.resolved_at || null,
      internalNotes: Array.isArray(sub.internal_notes) ? sub.internal_notes : [],
      raw: sub,
    });
  }

  // 2. Load recruitment_applications if service role configured
  if (isSupabaseServiceConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { data: apps } = await supabase
        .from("recruitment_applications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(150);

      for (const app of apps || []) {
        const isNew = app.application_status === "New Application";
        items.push({
          id: app.id,
          originTable: "recruitment_applications",
          referenceCode: `JOB-${String(app.id).slice(0, 6).toUpperCase()}`,
          source: "careers",
          sourceLabel: "CAREERS APPLICATION",
          name: app.full_name,
          email: app.email,
          phone: app.phone,
          subject: app.position_title,
          messagePreview: app.introduction || "",
          receivedAt: app.created_at,
          status: app.application_status,
          priority: "normal",
          isRead: !isNew,
          isNew,
          assignedTo: null,
          respondedAt: null,
          respondedBy: null,
          resolvedAt: null,
          internalNotes: [],
          raw: app,
        });
      }
    }
  }

  // Sort newest first
  items.sort(
    (a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime()
  );

  // Compute accurate summary & NEW counts per category before filtering
  const newBySource: Record<InboxSourceCategory, number> = {
    chatbot: 0,
    contact: 0,
    demo: 0,
    general: 0,
    product: 0,
    waitlist: 0,
    careers: 0,
  };
  let totalNew = 0;
  let totalUnread = 0;
  let pendingResponses = 0;
  let resolvedCount = 0;
  let highPriorityCount = 0;

  for (const item of items) {
    if (item.isNew) {
      totalNew++;
      newBySource[item.source]++;
    }
    if (!item.isRead) totalUnread++;
    if (!item.respondedAt && item.status !== "closed" && item.status !== "archived" && item.status !== "resolved") {
      pendingResponses++;
    }
    if (item.status === "resolved" || item.status === "closed" || item.status === "converted" || item.status === "Offered") {
      resolvedCount++;
    }
    if (item.priority === "high" || item.priority === "urgent") {
      highPriorityCount++;
    }
  }

  // Apply filters
  const filtered = items.filter((item) => {
    if (sourceFilter !== "all" && item.source !== sourceFilter) return false;
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (priorityFilter !== "all" && item.priority !== priorityFilter) return false;
    if (readFilter === "unread" && item.isRead) return false;
    if (readFilter === "read" && !item.isRead) return false;
    if (assignedFilter !== "all" && item.assignedTo !== assignedFilter) return false;
    if (q) {
      const hay = `${item.name} ${item.email} ${item.referenceCode} ${item.subject} ${item.messagePreview}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const paged = filtered.slice(start, start + pageSize);

  return NextResponse.json(
    {
      items: paged,
      total,
      page,
      pageSize,
      summary: {
        totalAll: items.length,
        totalNew,
        totalUnread,
        pendingResponses,
        resolvedCount,
        highPriorityCount,
        newBySource,
      },
    },
    { status: 200 }
  );
}
