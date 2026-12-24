import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import { createResumeSignedUrl } from "@/lib/recruitment";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase storage is not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const { id } = await context.params;
  const { data: appRow } = await supabase
    .from("recruitment_applications")
    .select("resume_storage_path, resume_original_name")
    .eq("id", id)
    .maybeSingle();

  if (!appRow?.resume_storage_path) {
    return NextResponse.json({ error: "Resume not found." }, { status: 404 });
  }

  const signedUrl = await createResumeSignedUrl(appRow.resume_storage_path, 300);
  if (!signedUrl) {
    return NextResponse.json({ error: "Could not generate secure download URL." }, { status: 500 });
  }

  return NextResponse.json(
    {
      url: signedUrl,
      filename: appRow.resume_original_name,
      expiresInSeconds: 300,
    },
    { status: 200 }
  );
}
