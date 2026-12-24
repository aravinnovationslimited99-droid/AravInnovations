import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import { APPLICATION_STATUSES, ApplicationStatus } from "@/lib/recruitment";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const { id } = await context.params;
  const [appRes, historyRes, notesRes] = await Promise.all([
    supabase.from("recruitment_applications").select("*").eq("id", id).maybeSingle(),
    supabase
      .from("recruitment_status_history")
      .select("*")
      .eq("application_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("recruitment_notes")
      .select("*")
      .eq("application_id", id)
      .order("created_at", { ascending: false }),
  ]);

  if (appRes.error || !appRes.data) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  return NextResponse.json(
    {
      application: appRes.data,
      history: historyRes.data || [],
      notes: notesRes.data || [],
    },
    { status: 200 }
  );
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const { id } = await context.params;
  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const newStatus = String(body.status || "") as ApplicationStatus;
  const notes = String(body.notes || "").trim().slice(0, 1000) || null;

  if (!(APPLICATION_STATUSES as readonly string[]).includes(newStatus)) {
    return NextResponse.json({ error: "Invalid application status." }, { status: 400 });
  }

  const { data: current } = await supabase
    .from("recruitment_applications")
    .select("id, application_status")
    .eq("id", id)
    .maybeSingle();

  if (!current) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  const previousStatus = current.application_status;

  const { data: updated, error: updateError } = await supabase
    .from("recruitment_applications")
    .update({ application_status: newStatus })
    .eq("id", id)
    .select("*")
    .single();

  if (updateError || !updated) {
    return NextResponse.json({ error: "Failed to update application status." }, { status: 500 });
  }

  const { data: historyEntry } = await supabase
    .from("recruitment_status_history")
    .insert({
      application_id: id,
      previous_status: previousStatus,
      new_status: newStatus,
      changed_by: session.user.email,
      notes,
    })
    .select("*")
    .single();

  return NextResponse.json({ application: updated, historyEntry }, { status: 200 });
}
