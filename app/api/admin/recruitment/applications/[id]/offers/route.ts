import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

const OFFER_STATUSES = [
  "Draft",
  "Offered",
  "Offer Accepted",
  "Offer Declined",
  "Withdrawn",
  "Joined",
] as const;

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ offers: [], configured: false }, { status: 200 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ offers: [], configured: false }, { status: 200 });
  }

  const { id } = await context.params;
  const { data, error } = await supabase
    .from("recruitment_offers")
    .select("*")
    .eq("application_id", id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Failed to load offers." }, { status: 500 });
  }

  return NextResponse.json({ offers: data || [], configured: true }, { status: 200 });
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

  const designation = String(body.designation || "").trim().slice(0, 160);
  const department = String(body.department || "").trim().slice(0, 120);
  const compensationAmount = Number(body.compensation_amount);
  const currency = String(body.currency || "INR").trim().slice(0, 10);
  const period = body.compensation_period === "monthly" ? "monthly" : "annual";
  const offerStatus = OFFER_STATUSES.includes(body.offer_status as (typeof OFFER_STATUSES)[number])
    ? (body.offer_status as string)
    : "Draft";

  if (!designation || !department || !Number.isFinite(compensationAmount) || compensationAmount < 0) {
    return NextResponse.json(
      { error: "Designation, department, and a valid compensation amount are required." },
      { status: 400 }
    );
  }

  const parsedFixed =
    body.fixed_component !== undefined && body.fixed_component !== ""
      ? Number(body.fixed_component)
      : null;
  const parsedVariable =
    body.variable_component !== undefined && body.variable_component !== ""
      ? Number(body.variable_component)
      : null;

  const { data: saved, error } = await supabase
    .from("recruitment_offers")
    .insert({
      application_id: id,
      designation,
      department,
      compensation_amount: compensationAmount,
      currency,
      compensation_period: period,
      fixed_component: parsedFixed !== null && Number.isFinite(parsedFixed) ? parsedFixed : null,
      variable_component:
        parsedVariable !== null && Number.isFinite(parsedVariable) ? parsedVariable : null,
      offer_date: body.offer_date ? String(body.offer_date) : null,
      expiry_date: body.expiry_date ? String(body.expiry_date) : null,
      joining_date: body.joining_date ? String(body.joining_date) : null,
      offer_status: offerStatus,
      internal_notes: body.internal_notes ? String(body.internal_notes).trim().slice(0, 2000) : null,
      created_by: session.user.email,
    })
    .select("*")
    .single();

  if (error || !saved) {
    return NextResponse.json({ error: "Failed to save offer record." }, { status: 500 });
  }

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: "OFFER_CREATED",
    entity_type: "recruitment_offer",
    entity_id: saved.id,
    details: { application_id: id, designation, offer_status: offerStatus },
  });

  return NextResponse.json(saved, { status: 201 });
}
