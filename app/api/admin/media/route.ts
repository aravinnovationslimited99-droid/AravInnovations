import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, hasAdminPermission } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

const ALLOWED_MIMES = new Set([
  "image/webp",
  "image/png",
  "image/jpeg",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
]);

function sanitizeSvg(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "")
    .replace(/javascript:/gi, "");
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "media.manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ assets: [], configured: false }, { status: 200 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ assets: [], configured: false }, { status: 200 });
  }

  const typeFilter = request.nextUrl.searchParams.get("type");
  const q = request.nextUrl.searchParams.get("q")?.trim().toLowerCase();

  let query = supabase
    .from("cms_media_assets")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (typeFilter === "image") {
    query = query.like("mime_type", "image/%");
  } else if (typeFilter === "video") {
    query = query.like("mime_type", "video/%");
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: "Failed to load media library." }, { status: 500 });
  }

  let assets = data || [];
  if (q) {
    assets = assets.filter(
      (a: Record<string, unknown>) =>
        String(a.title || "").toLowerCase().includes(q) ||
        String(a.alt_text || "").toLowerCase().includes(q) ||
        String(a.storage_path || "").toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ assets, configured: true }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "media.manage") || !session.user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json({ error: "Supabase service role not configured." }, { status: 503 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    // External video URL registration
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
    }
    const url = String(body.public_url || "").trim();
    if (!/^https?:\/\//i.test(url)) {
      return NextResponse.json({ error: "Valid http/https URL is required." }, { status: 400 });
    }
    const storagePath = `external/${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const { data: saved, error } = await supabase
      .from("cms_media_assets")
      .insert({
        storage_path: storagePath,
        public_url: url,
        title: String(body.title || "External Video").slice(0, 160),
        alt_text: String(body.alt_text || "").slice(0, 240),
        description: String(body.description || "").slice(0, 500),
        mime_type: "video/mp4",
        size_bytes: 0,
        uploaded_by: session.user.email,
      })
      .select("*")
      .single();
    if (error) {
      return NextResponse.json({ error: "Failed to save external media." }, { status: 500 });
    }
    return NextResponse.json({ asset: saved }, { status: 201 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File is required." }, { status: 400 });
  }
  if (!ALLOWED_MIMES.has(file.type)) {
    return NextResponse.json({ error: `Unsupported file type: ${file.type}` }, { status: 400 });
  }
  if (file.size > 50 * 1024 * 1024) {
    return NextResponse.json({ error: "File exceeds 50 MB limit." }, { status: 400 });
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const storagePath = `${file.type.startsWith("video/") ? "videos" : "images"}/${Date.now()}-${safeName}`;

  let uploadBuffer: Buffer | ArrayBuffer = await file.arrayBuffer();
  if (file.type === "image/svg+xml") {
    const rawSvg = new TextDecoder().decode(uploadBuffer);
    uploadBuffer = Buffer.from(sanitizeSvg(rawSvg), "utf-8");
  }

  const { error: upErr } = await supabase.storage
    .from("cms-media")
    .upload(storagePath, uploadBuffer, {
      contentType: file.type,
      upsert: false,
    });

  if (upErr) {
    return NextResponse.json({ error: `Upload failed: ${upErr.message}` }, { status: 500 });
  }

  const { data: pub } = supabase.storage.from("cms-media").getPublicUrl(storagePath);

  const { data: saved, error: dbErr } = await supabase
    .from("cms_media_assets")
    .insert({
      storage_path: storagePath,
      public_url: pub.publicUrl,
      title: String(formData.get("title") || file.name).slice(0, 160),
      alt_text: String(formData.get("alt_text") || "").slice(0, 240),
      description: String(formData.get("description") || "").slice(0, 500),
      mime_type: file.type,
      size_bytes: file.size,
      uploaded_by: session.user.email,
    })
    .select("*")
    .single();

  if (dbErr) {
    return NextResponse.json({ error: "Failed to save media metadata." }, { status: 500 });
  }

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: "MEDIA_UPLOADED",
    entity_type: "cms_media_asset",
    entity_id: saved.id,
    details: { storage_path: storagePath, mime_type: file.type, size: file.size },
  });

  return NextResponse.json({ asset: saved }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "media.manage")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  let body: { id?: string; title?: string; alt_text?: string; description?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!body.id) {
    return NextResponse.json({ error: "Asset id is required." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("cms_media_assets")
    .update({
      title: body.title?.slice(0, 160),
      alt_text: body.alt_text?.slice(0, 240),
      description: body.description?.slice(0, 500),
    })
    .eq("id", body.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to update media asset." }, { status: 500 });
  }
  return NextResponse.json({ asset: data }, { status: 200 });
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!hasAdminPermission(session, "media.manage") || !session.user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Asset id is required." }, { status: 400 });
  }

  const { data: asset } = await supabase
    .from("cms_media_assets")
    .select("storage_path")
    .eq("id", id)
    .maybeSingle();

  if (asset?.storage_path && !asset.storage_path.startsWith("external/")) {
    await supabase.storage.from("cms-media").remove([asset.storage_path]);
  }

  const { error } = await supabase.from("cms_media_assets").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: "Failed to delete asset." }, { status: 500 });
  }

  await supabase.from("admin_audit_logs").insert({
    admin_user_id: session.user.id,
    admin_email: session.user.email,
    action: "MEDIA_DELETED",
    entity_type: "cms_media_asset",
    entity_id: id,
    details: { storage_path: asset?.storage_path },
  });

  return NextResponse.json({ deleted: true }, { status: 200 });
}
