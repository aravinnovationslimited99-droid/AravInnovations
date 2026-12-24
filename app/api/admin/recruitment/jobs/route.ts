import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import { WORK_MODES, normalizeJob, sanitizeHttpUrl, slugifyJobTitle } from "@/lib/recruitment";

export async function GET() {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ jobs: [], configured: false }, { status: 200 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ jobs: [], configured: false }, { status: 200 });
  }

  const { data, error } = await supabase
    .from("recruitment_jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Failed to load jobs." }, { status: 500 });
  }

  return NextResponse.json({ jobs: (data || []).map(normalizeJob), configured: true }, { status: 200 });
}

export async function POST(request: NextRequest) {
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

  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title = String(body.title || "").trim().slice(0, 180);
  const department = String(body.department || "").trim().slice(0, 120);
  const employmentType = String(body.employment_type || "Full-Time").trim().slice(0, 60);
  const workMode = WORK_MODES.includes(body.work_mode) ? body.work_mode : "Hybrid";
  const location = String(body.location || "").trim().slice(0, 150);
  const experienceLevel = String(body.experience_level || "").trim().slice(0, 100);
  const shortDescription = String(body.short_description || "").trim().slice(0, 500);
  const fullDescription = String(body.full_description || "").trim().slice(0, 8000);
  const status = body.status === "published" || body.status === "closed" ? body.status : "draft";
  const slug = slugifyJobTitle(body.slug || title);

  if (!title || !department || !location || !experienceLevel || !shortDescription || !slug) {
    return NextResponse.json(
      { error: "Title, department, location, experience level, and short description are required." },
      { status: 400 }
    );
  }

  const toList = (val: unknown): string[] =>
    Array.isArray(val)
      ? val.map((x) => String(x).trim()).filter(Boolean).slice(0, 50)
      : String(val || "")
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean)
          .slice(0, 50);

  const openings =
    body.openings !== undefined && body.openings !== null && body.openings !== ""
      ? Math.max(0, parseInt(String(body.openings), 10) || 0)
      : null;

  const { data, error } = await supabase
    .from("recruitment_jobs")
    .insert({
      title,
      slug,
      department,
      employment_type: employmentType,
      work_mode: workMode,
      location,
      experience_level: experienceLevel,
      short_description: shortDescription,
      full_description: fullDescription,
      responsibilities: toList(body.responsibilities),
      required_skills: toList(body.required_skills),
      qualifications: toList(body.qualifications),
      openings,
      application_deadline: body.application_deadline || null,
      status,
      linkedin_url: sanitizeHttpUrl(body.linkedin_url),
    })
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "A job with this slug already exists." }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create job listing." }, { status: 500 });
  }

  return NextResponse.json(normalizeJob(data), { status: 201 });
}
