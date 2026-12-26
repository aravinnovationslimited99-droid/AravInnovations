import { NextResponse } from "next/server";
import { getAdminSession, hasAdminPermission } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseConfigured, isSupabaseServiceConfigured } from "@/lib/supabase/config";

export async function GET() {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "overview.view")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabaseConfigured = isSupabaseConfigured();
  const serviceConfigured = isSupabaseServiceConfigured();
  let dbConnected = false;
  let dbLatencyMs: number | null = null;
  let auditLogs: unknown[] = [];

  if (serviceConfigured) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const start = Date.now();
      const { error } = await supabase
        .from("submissions")
        .select("id", { count: "exact", head: true });
      dbLatencyMs = Date.now() - start;
      dbConnected = !error;

      if (hasAdminPermission(session, "system.manage")) {
        const { data: logs } = await supabase
          .from("admin_audit_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50);
        auditLogs = logs || [];
      }
    }
  }

  return NextResponse.json(
    {
      health: {
        api: "healthy",
        supabaseConfigured,
        serviceConfigured,
        dbConnected,
        dbLatencyMs,
        emailConfigured: Boolean(process.env.SMTP_HOST || process.env.RESEND_API_KEY),
        authMode: session.mode,
      },
      auditLogs,
    },
    { status: 200 }
  );
}
