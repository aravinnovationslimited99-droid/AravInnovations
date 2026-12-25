import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

/**
 * Fetches the published payload of a centralized CMS block for a given key & locale.
 * Always falls back cleanly to the provided existing live content if Supabase is not
 * yet configured or if no published override exists — never renders empty content.
 */
export async function getPublishedCmsBlock<T extends Record<string, unknown>>(
  contentKey: string,
  locale: string,
  fallback: T
): Promise<T> {
  if (!isSupabaseServiceConfigured()) {
    return fallback;
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return fallback;
  }

  try {
    const { data, error } = await supabase
      .from("cms_content_blocks")
      .select("published_payload")
      .eq("content_key", contentKey)
      .eq("locale", locale)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data?.published_payload || typeof data.published_payload !== "object") {
      return fallback;
    }

    return {
      ...fallback,
      ...(data.published_payload as Partial<T>),
    };
  } catch {
    return fallback;
  }
}
