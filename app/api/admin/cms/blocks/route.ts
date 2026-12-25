import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ blocks: [], configured: false }, { status: 200 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ blocks: [], configured: false }, { status: 200 });
  }

  const locale = request.nextUrl.searchParams.get("locale");
  const contentType = request.nextUrl.searchParams.get("content_type");

  let query = supabase
    .from("cms_content_blocks")
    .select("*")
    .order("updated_at", { ascending: false });

  if (locale) query = query.eq("locale", locale);
  if (contentType) query = query.eq("content_type", contentType);

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: "Failed to load CMS content blocks." }, { status: 500 });
  }

  return NextResponse.json({ blocks: data || [], configured: true }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.isAuthenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json(
      { error: "Supabase service role is not configured." },
      { status: 503 }
    );
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  let body: {
    content_key?: string;
    content_type?: string;
    locale?: string;
    payload?: Record<string, unknown>;
    publish?: boolean;
    change_note?: string;
    revalidate_paths?: string[];
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const contentKey = String(body.content_key || "").trim();
  const contentType = String(body.content_type || "section").trim();
  const locale = String(body.locale || "en").trim();
  const payload = body.payload && typeof body.payload === "object" ? body.payload : {};
  const shouldPublish = Boolean(body.publish);

  if (!contentKey) {
    return NextResponse.json({ error: "content_key is required." }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from("cms_content_blocks")
    .select("id, version, published_payload")
    .eq("content_key", contentKey)
    .eq("locale", locale)
    .maybeSingle();

  const nextVersion = existing ? Number(existing.version) + 1 : 1;
  const record = {
    content_key: contentKey,
    content_type: contentType,
    locale,
    draft_payload: payload,
    published_payload: shouldPublish ? payload : existing?.published_payload ?? null,
    status: shouldPublish ? "published" : "draft",
    version: nextVersion,
    updated_by: session.user.email,
    published_at: shouldPublish ? new Date().toISOString() : null,
  };

  const { data: saved, error } = await supabase
    .from("cms_content_blocks")
    .upsert(record, { onConflict: "content_key,locale" })
    .select("*")
    .single();

  if (error || !saved) {
    return NextResponse.json({ error: "Failed to save CMS block." }, { status: 500 });
  }

  await supabase.from("cms_content_versions").insert({
    block_id: saved.id,
    version: nextVersion,
    payload,
    changed_by: session.user.email,
    change_note: body.change_note || (shouldPublish ? "Published update" : "Saved draft"),
  });

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: shouldPublish ? "CMS_PUBLISH" : "CMS_DRAFT_SAVE",
    entity_type: "cms_content_block",
    entity_id: saved.id,
    details: { content_key: contentKey, locale, version: nextVersion },
  });

  if (shouldPublish) {
    const paths = Array.isArray(body.revalidate_paths) ? body.revalidate_paths : [`/${locale}`];
    for (const p of paths) {
      if (typeof p === "string" && p.startsWith("/")) {
        revalidatePath(p);
      }
    }
  }

  return NextResponse.json({ block: saved }, { status: 200 });
}
