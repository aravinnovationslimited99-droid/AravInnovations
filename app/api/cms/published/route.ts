import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ blocks: {}, configured: false }, { status: 200 });
  }

  try {
    const supabase = await getSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ blocks: {}, configured: false }, { status: 200 });
    }

    const locale = request.nextUrl.searchParams.get("locale") || "en";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("cms_content_blocks")
      .select("content_key, content_type, locale, published_payload, published_at, version")
      .eq("status", "published")
      .in("locale", [locale, "global"]);

    if (error) {
      return NextResponse.json({ blocks: {}, configured: true }, { status: 200 });
    }

    const blocks: Record<string, unknown> = {};
    for (const row of data || []) {
      if (row?.content_key && row?.published_payload) {
        blocks[row.content_key] = row.published_payload;
      }
    }

    return NextResponse.json({ blocks, configured: true }, { status: 200 });
  } catch {
    return NextResponse.json({ blocks: {}, configured: false }, { status: 200 });
  }
}
