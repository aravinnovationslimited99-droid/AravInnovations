import { NextRequest, NextResponse } from "next/server";
import {
  getAdminSession,
  hasAdminPermission,
  ROLE_DEFAULT_PERMISSIONS,
  type AdminRole,
} from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

export async function GET() {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "employees.read")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json(
      { profiles: [], invitations: [], configured: false },
      { status: 200 }
    );
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { profiles: [], invitations: [], configured: false },
      { status: 200 }
    );
  }

  const [{ data: profiles }, { data: invitations }] = await Promise.all([
    supabase
      .from("admin_profiles")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("employee_invitations")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return NextResponse.json(
    {
      profiles: profiles || [],
      invitations: invitations || [],
      configured: true,
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "employees.manage") || !session.user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase service role not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  let body: {
    email?: string;
    full_name?: string;
    department?: string;
    role?: AdminRole;
    permissions?: string[];
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const email = String(body.email || "").trim().toLowerCase();
  const fullName = String(body.full_name || "").trim().slice(0, 120);
  const department = String(body.department || "Engineering").trim().slice(0, 80);
  const role: AdminRole =
    body.role && body.role in ROLE_DEFAULT_PERMISSIONS ? body.role : "employee";

  if (!email || !email.includes("@") || !fullName) {
    return NextResponse.json(
      { error: "Valid email and full name are required." },
      { status: 400 }
    );
  }

  const permissions = Array.isArray(body.permissions)
    ? body.permissions
    : ROLE_DEFAULT_PERMISSIONS[role];

  const { data: invite, error } = await supabase
    .from("employee_invitations")
    .upsert(
      {
        email,
        full_name: fullName,
        department,
        role,
        permissions,
        status: "pending",
        invited_by: session.user.email,
      },
      { onConflict: "email" }
    )
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to create invitation." }, { status: 500 });
  }

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: "EMPLOYEE_INVITED",
    entity_type: "employee_invitation",
    entity_id: invite.id,
    details: { email, role, department },
  });

  return NextResponse.json({ invitation: invite }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "employees.manage") || !session.user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  let body: {
    id?: string;
    role?: AdminRole;
    department?: string;
    is_active?: boolean;
    permissions?: string[];
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!body.id) {
    return NextResponse.json({ error: "Profile id is required." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (body.role && body.role in ROLE_DEFAULT_PERMISSIONS) updates.role = body.role;
  if (body.department !== undefined) updates.department = String(body.department).slice(0, 80);
  if (typeof body.is_active === "boolean") updates.is_active = body.is_active;
  if (Array.isArray(body.permissions)) updates.permissions = body.permissions;

  const { data: updated, error } = await supabase
    .from("admin_profiles")
    .update(updates)
    .eq("id", body.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to update employee profile." }, { status: 500 });
  }

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: "EMPLOYEE_UPDATED",
    entity_type: "admin_profile",
    entity_id: body.id,
    details: updates,
  });

  return NextResponse.json({ profile: updated }, { status: 200 });
}
