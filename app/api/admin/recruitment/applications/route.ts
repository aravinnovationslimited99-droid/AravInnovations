import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import { APPLICATION_STATUSES, getRecruitmentStats } from "@/lib/recruitment";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json(
      {
        applications: [],
        total: 0,
        stats: await getRecruitmentStats(),
        configured: false,
      },
      { status: 200 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { applications: [], total: 0, stats: await getRecruitmentStats(), configured: false },
      { status: 200 }
    );
  }

  const sp = request.nextUrl.searchParams;
  const q = (sp.get("q") || "").trim().toLowerCase();
  const statusFilter = sp.get("status") || "";
  const jobIdFilter = sp.get("job_id") || "";
  const dateFrom = sp.get("date_from") || "";
  const dateTo = sp.get("date_to") || "";
  const sortOrder = sp.get("sort") === "asc" ? true : false;
  const page = Math.max(1, parseInt(sp.get("page") || "1", 10) || 1);
  const pageSize = Math.min(50, Math.max(1, parseInt(sp.get("page_size") || "20", 10) || 20));

  let query = supabase
    .from("recruitment_applications")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: sortOrder });

  if (statusFilter && (APPLICATION_STATUSES as readonly string[]).includes(statusFilter)) {
    query = query.eq("application_status", statusFilter);
  }
  if (jobIdFilter) {
    query = query.eq("job_id", jobIdFilter);
  }
  if (dateFrom) {
    query = query.gte("created_at", dateFrom);
  }
  if (dateTo) {
    query = query.lte("created_at", `${dateTo}T23:59:59.999Z`);
  }
  if (q) {
    const safeQ = q.replace(/[,()]/g, " ").trim();
    if (safeQ) {
      query = query.or(
        `full_name.ilike.%${safeQ}%,email.ilike.%${safeQ}%,position_title.ilike.%${safeQ}%`
      );
    }
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const [{ data, count, error }, stats] = await Promise.all([query, getRecruitmentStats()]);

  if (error) {
    return NextResponse.json({ error: "Failed to load applications." }, { status: 500 });
  }

  return NextResponse.json(
    {
      applications: data || [],
      total: count || 0,
      page,
      pageSize,
      stats,
      configured: true,
    },
    { status: 200 }
  );
}
