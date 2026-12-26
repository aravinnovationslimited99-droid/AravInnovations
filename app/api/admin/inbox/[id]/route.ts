import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, hasAdminPermission } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "inbox.manage") || !session.user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase service role not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const { id } = await context.params;
  let body: {
    originTable?: "submissions" | "recruitment_applications";
    action?:
      | "markRead"
      | "markUnread"
      | "assign"
      | "priority"
      | "status"
      | "addNote"
      | "recordResponse"
      | "resolve"
      | "archive";
    assignedTo?: string | null;
    priority?: "low" | "normal" | "high" | "urgent";
    status?: string;
    note?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const origin = body.originTable || "submissions";

  if (origin === "recruitment_applications") {
    if (body.action === "addNote" && body.note?.trim()) {
      await supabase.from("recruitment_notes").insert({
        application_id: id,
        admin_user_id: session.user.id,
        admin_email: session.user.email,
        note: body.note.trim().slice(0, 3000),
      });
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    if (body.action === "status" && body.status) {
      const { data: curr } = await supabase
        .from("recruitment_applications")
        .select("application_status")
        .eq("id", id)
        .single();

      await supabase
        .from("recruitment_applications")
        .update({ application_status: body.status })
        .eq("id", id);

      await supabase.from("recruitment_status_history").insert({
        application_id: id,
        previous_status: curr?.application_status || null,
        new_status: body.status,
        changed_by: session.user.email,
      });

      return NextResponse.json({ ok: true }, { status: 200 });
    }

    return NextResponse.json({ error: "Unsupported action for recruitment application." }, { status: 400 });
  }

  // Submissions workflow update (preserves original submitted data!)
  const updates: Record<string, unknown> = {};

  switch (body.action) {
    case "markRead":
      updates.is_read = true;
      break;
    case "markUnread":
      updates.is_read = false;
      break;
    case "assign":
      updates.assigned_to = body.assignedTo || null;
      updates.assigned_at = body.assignedTo ? new Date().toISOString() : null;
      updates.is_read = true;
      break;
    case "priority":
      if (body.priority && ["low", "normal", "high", "urgent"].includes(body.priority)) {
        updates.priority = body.priority;
      }
      break;
    case "status":
      if (body.status) {
        updates.status = body.status;
        updates.is_read = true;
      }
      break;
    case "recordResponse":
      updates.responded_at = new Date().toISOString();
      updates.responded_by = session.user.email;
      updates.status = "contacted";
      updates.is_read = true;
      break;
    case "resolve":
      updates.resolved_at = new Date().toISOString();
      updates.status = "closed";
      updates.is_read = true;
      break;
    case "archive":
      updates.status = "archived";
      updates.is_read = true;
      break;
    case "addNote": {
      if (!body.note?.trim()) {
        return NextResponse.json({ error: "Note text is required." }, { status: 400 });
      }
      const { data: existing } = await supabase
        .from("submissions")
        .select("internal_notes")
        .eq("id", id)
        .single();
      const prevNotes = Array.isArray(existing?.internal_notes)
        ? existing.internal_notes
        : [];
      updates.internal_notes = [
        ...prevNotes,
        {
          id: `note-${Date.now()}`,
          author: session.user.email,
          note: body.note.trim().slice(0, 2000),
          createdAt: new Date().toISOString(),
        },
      ];
      break;
    }
    default:
      return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  }

  const { data: updated, error } = await supabase
    .from("submissions")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to update submission." }, { status: 500 });
  }

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: `INBOX_${String(body.action || "UPDATE").toUpperCase()}`,
    entity_type: "submission",
    entity_id: id,
    details: { action: body.action },
  });

  return NextResponse.json({ item: updated }, { status: 200 });
}
