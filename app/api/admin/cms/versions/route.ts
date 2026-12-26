import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession, hasAdminPermission } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "cms.read")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ versions: [], configured: false }, { status: 200 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ versions: [], configured: false }, { status: 200 });
  }

  const contentKey = request.nextUrl.searchParams.get("content_key");
  const locale = request.nextUrl.searchParams.get("locale") || "en";

  let query = supabase
    .from("cms_content_versions")
    .select(
      "id, block_id, version, payload, changed_by, change_note, created_at, cms_content_blocks!inner(content_key, locale, content_type, status)"
    )
    .order("created_at", { ascending: false })
    .limit(50);

  if (contentKey) {
    query = query.eq("cms_content_blocks.content_key", contentKey);
  }
  if (locale) {
    query = query.eq("cms_content_blocks.locale", locale);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: "Failed to load version history." }, { status: 500 });
  }

  return NextResponse.json({ versions: data || [], configured: true }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "cms.publish") || !session.user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  let body: { version_id?: string; publish?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (!body.version_id) {
    return NextResponse.json({ error: "version_id is required." }, { status: 400 });
  }

  const { data: ver, error: verErr } = await supabase
    .from("cms_content_versions")
    .select("*, cms_content_blocks(*)")
    .eq("id", body.version_id)
    .single();

  if (verErr || !ver) {
    return NextResponse.json({ error: "Version not found." }, { status: 404 });
  }

  const block = ver.cms_content_blocks as {
    id: string;
    content_key: string;
    locale: string;
    version: number;
    published_payload: Record<string, unknown> | null;
  };
  const nextVersion = Number(block.version) + 1;
  const shouldPublish = Boolean(body.publish);

  const { data: updated, error: updErr } = await supabase
    .from("cms_content_blocks")
    .update({
      draft_payload: ver.payload,
      published_payload: shouldPublish ? ver.payload : block.published_payload,
      status: shouldPublish ? "published" : "draft",
      version: nextVersion,
      updated_by: session.user.email,
      published_at: shouldPublish ? new Date().toISOString() : null,
    })
    .eq("id", block.id)
    .select("*")
    .single();

  if (updErr || !updated) {
    return NextResponse.json({ error: "Failed to restore version." }, { status: 500 });
  }

  await supabase.from("cms_content_versions").insert({
    block_id: block.id,
    version: nextVersion,
    payload: ver.payload,
    changed_by: session.user.email,
    change_note: `Restored from v${ver.version}`,
  });

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: "CMS_VERSION_RESTORED",
    entity_type: "cms_content_block",
    entity_id: block.id,
    details: {
      content_key: block.content_key,
      restored_from: ver.version,
      new_version: nextVersion,
      published: shouldPublish,
    },
  });

  if (shouldPublish) {
    revalidatePath(`/${block.locale}`);
    revalidatePath("/", "layout");
  }

  return NextResponse.json({ block: updated }, { status: 200 });
}
