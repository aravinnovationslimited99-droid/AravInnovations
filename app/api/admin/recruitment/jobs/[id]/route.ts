import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import { WORK_MODES, normalizeJob, sanitizeHttpUrl, slugifyJobTitle } from "@/lib/recruitment";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase service role is not configured." }, { status: 503 });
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

  const updates: Record<string, any> = {};
  if (typeof body.title === "string") updates.title = body.title.trim().slice(0, 180);
  if (typeof body.slug === "string") updates.slug = slugifyJobTitle(body.slug);
  if (typeof body.department === "string") updates.department = body.department.trim().slice(0, 120);
  if (typeof body.employment_type === "string") updates.employment_type = body.employment_type.trim().slice(0, 60);
  if (WORK_MODES.includes(body.work_mode)) updates.work_mode = body.work_mode;
  if (typeof body.location === "string") updates.location = body.location.trim().slice(0, 150);
  if (typeof body.experience_level === "string") updates.experience_level = body.experience_level.trim().slice(0, 100);
  if (typeof body.short_description === "string") updates.short_description = body.short_description.trim().slice(0, 500);
  if (typeof body.full_description === "string") updates.full_description = body.full_description.trim().slice(0, 8000);
  if (body.status === "draft" || body.status === "published" || body.status === "closed") updates.status = body.status;
  if (body.openings !== undefined) {
    updates.openings = body.openings === null || body.openings === "" ? null : Math.max(0, parseInt(String(body.openings), 10) || 0);
  }
  if (body.application_deadline !== undefined) {
    updates.application_deadline = body.application_deadline || null;
  }
  if (body.linkedin_url !== undefined) {
    updates.linkedin_url = sanitizeHttpUrl(body.linkedin_url);
  }

  const toList = (val: unknown): string[] =>
    Array.isArray(val)
      ? val.map((x) => String(x).trim()).filter(Boolean).slice(0, 50)
      : String(val || "").split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 50);

  if (body.responsibilities !== undefined) updates.responsibilities = toList(body.responsibilities);
  if (body.required_skills !== undefined) updates.required_skills = toList(body.required_skills);
  if (body.qualifications !== undefined) updates.qualifications = toList(body.qualifications);

  const { data, error } = await supabase
    .from("recruitment_jobs")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Failed to update job listing." }, { status: 500 });
  }

  return NextResponse.json(normalizeJob(data), { status: 200 });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase service role is not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const { id } = await context.params;
  const { error } = await supabase.from("recruitment_jobs").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: "Failed to delete job listing." }, { status: 500 });
  }

  return NextResponse.json({ deleted: true }, { status: 200 });
}
