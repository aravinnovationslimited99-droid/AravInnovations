import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ interviews: [], configured: false }, { status: 200 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ interviews: [], configured: false }, { status: 200 });
  }

  const { id } = await context.params;
  const { data, error } = await supabase
    .from("recruitment_interviews")
    .select("*")
    .eq("application_id", id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Failed to load interviews." }, { status: 500 });
  }

  return NextResponse.json({ interviews: data || [], configured: true }, { status: 200 });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase service role not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const { id } = await context.params;
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const roundName = String(body.round_name || "").trim().slice(0, 120);
  if (!roundName) {
    return NextResponse.json({ error: "Interview round name is required." }, { status: 400 });
  }

  const { data: saved, error } = await supabase
    .from("recruitment_interviews")
    .insert({
      application_id: id,
      round_name: roundName,
      interview_type: String(body.interview_type || "Video").trim().slice(0, 60),
      interview_date: body.interview_date ? String(body.interview_date) : null,
      interview_time: body.interview_time ? String(body.interview_time).trim().slice(0, 40) : null,
      interviewer: body.interviewer ? String(body.interviewer).trim().slice(0, 150) : null,
      result: body.result ? String(body.result).trim().slice(0, 60) : null,
      feedback: body.feedback ? String(body.feedback).trim().slice(0, 2000) : null,
      internal_notes: body.internal_notes ? String(body.internal_notes).trim().slice(0, 2000) : null,
      next_interview_date: body.next_interview_date ? String(body.next_interview_date) : null,
      created_by: session.user.email,
    })
    .select("*")
    .single();

  if (error || !saved) {
    return NextResponse.json({ error: "Failed to save interview record." }, { status: 500 });
  }

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: "INTERVIEW_RECORDED",
    entity_type: "recruitment_interview",
    entity_id: saved.id,
    details: { application_id: id, round_name: roundName },
  });

  return NextResponse.json(saved, { status: 201 });
}
