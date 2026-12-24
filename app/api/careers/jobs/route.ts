import { NextRequest, NextResponse } from "next/server";
import { getPublishedJobs } from "@/lib/recruitment";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const result = await getPublishedJobs({
    department: sp.get("department") || undefined,
    employment_type: sp.get("employment_type") || undefined,
    work_mode: sp.get("work_mode") || undefined,
    experience_level: sp.get("experience_level") || undefined,
    q: sp.get("q") || undefined,
  });

  return NextResponse.json(result, { status: 200 });
}
