import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, hasAdminPermission } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import { getSubmissionsAsync } from "@/lib/submissions";

export interface RecommendedAction {
  key: string;
  priority: "urgent" | "high" | "normal";
  title: string;
  summary: string;
  source: string;
  targetTab: "inbox" | "recruitment" | "chatbot_inquiries" | "chatbot";
  targetId?: string;
  isNew: boolean;
  createdAt: string;
}

export async function GET() {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "overview.view")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dismissedSet = new Set<string>();
  const actions: RecommendedAction[] = [];

  if (isSupabaseServiceConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { data: dismissed } = await supabase
        .from("admin_dismissed_recommendations")
        .select("recommendation_key");
      for (const d of dismissed || []) {
        dismissedSet.add(d.recommendation_key);
      }

      // 1. New recruitment applications awaiting review
      const { data: newApps } = await supabase
        .from("recruitment_applications")
        .select("id, full_name, position_title, created_at")
        .eq("application_status", "New Application")
        .order("created_at", { ascending: false })
        .limit(5);

      for (const app of newApps || []) {
        const key = `rec-app-${app.id}`;
        if (!dismissedSet.has(key)) {
          actions.push({
            key,
            priority: "high",
            title: `Review candidate application: ${app.full_name}`,
            summary: `Applied for ${app.position_title}`,
            source: "CAREERS",
            targetTab: "recruitment",
            targetId: app.id,
            isNew: true,
            createdAt: app.created_at,
          });
        }
      }
    }
  }

  // 2. Unread / high-priority / unanswered submissions (chatbot, demo, contact)
  const subs = await getSubmissionsAsync();
  for (const sub of (subs as unknown as Array<Record<string, unknown>>).slice(0, 30)) {
    const isUnread = !Boolean(sub.is_read) && (sub.status === "new" || !sub.status);
    const isChatbot = String(sub.source || "").toLowerCase().includes("chatbot");
    const isDemo =
      String(sub.source || "").toLowerCase().includes("demo") ||
      String(sub.service || "").toLowerCase().includes("demo");

    if (!isUnread && sub.responded_at) continue;

    const subId = String(sub.id || "");
    const subName = String(sub.name || "Visitor");
    const subCreatedAt = String(sub.submitted_at || sub.submittedAt || new Date().toISOString());
    const key = `rec-sub-${subId}`;
    if (dismissedSet.has(key)) continue;

    if (isDemo && isUnread) {
      actions.push({
        key,
        priority: "urgent",
        title: `Follow up on new demo request from ${subName}`,
        summary: String(sub.requirement || sub.service || "Demo request awaiting response"),
        source: "DEMO FORM",
        targetTab: "inbox",
        targetId: subId,
        isNew: true,
        createdAt: subCreatedAt,
      });
    } else if (isChatbot && isUnread) {
      actions.push({
        key,
        priority: "high",
        title: `Review new chatbot inquiry from ${subName}`,
        summary: String(sub.original_query || sub.requirement || "Visitor inquired via AI Chatbot"),
        source: "CHATBOT",
        targetTab: "inbox",
        targetId: subId,
        isNew: true,
        createdAt: subCreatedAt,
      });
    } else if (isUnread) {
      actions.push({
        key,
        priority: sub.priority === "urgent" || sub.priority === "high" ? "high" : "normal",
        title: `Respond to pending inquiry from ${subName}`,
        summary: String(sub.requirement || sub.service || "New website submission"),
        source: "CONTACT FORM",
        targetTab: "inbox",
        targetId: subId,
        isNew: true,
        createdAt: subCreatedAt,
      });
    }
  }

  // Sort: urgent -> high -> normal, then newest
  const rank = { urgent: 0, high: 1, normal: 2 };
  actions.sort((a, b) => {
    if (rank[a.priority] !== rank[b.priority]) {
      return rank[a.priority] - rank[b.priority];
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return NextResponse.json({ recommendations: actions.slice(0, 12) }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "overview.view") || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  let body: { key?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (!body.key) {
    return NextResponse.json({ error: "Recommendation key required." }, { status: 400 });
  }

  await supabase.from("admin_dismissed_recommendations").upsert(
    {
      recommendation_key: body.key,
      dismissed_by: session.user.email,
    },
    { onConflict: "recommendation_key" }
  );

  return NextResponse.json({ dismissed: true }, { status: 200 });
}
