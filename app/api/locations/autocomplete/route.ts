import { NextRequest, NextResponse } from "next/server";

export interface LocationSuggestion {
  city: string;
  region: string;
  country: string;
  countryCode: string;
  formatted: string;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map<string, { expiresAt: number; results: LocationSuggestion[] }>();

function buildFormatted(city: string, region: string, country: string): string {
  return [city, region, country].filter(Boolean).join(", ");
}

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") || "").trim();
  const lang = (request.nextUrl.searchParams.get("lang") || "en").slice(0, 5);

  if (q.length < 2) {
    return NextResponse.json({ results: [] }, { status: 200 });
  }

  const cacheKey = `${lang}:${q.toLowerCase()}`;
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json({ results: cached.results }, { status: 200 });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const geoapifyKey = process.env.GEOAPIFY_API_KEY;
    let results: LocationSuggestion[] = [];

    if (geoapifyKey) {
      const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
        q
      )}&type=city&limit=7&lang=${encodeURIComponent(lang)}&apiKey=${encodeURIComponent(geoapifyKey)}`;
      const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const features = Array.isArray(data?.features) ? data.features : [];
        results = features
          .map((f: { properties?: Record<string, string> }) => {
            const p = f.properties || {};
            const city = p.city || p.name || "";
            const region = p.state || p.county || "";
            const country = p.country || "";
            const countryCode = (p.country_code || "").toUpperCase();
            if (!city && !country) return null;
            return {
              city,
              region,
              country,
              countryCode,
              formatted: buildFormatted(city, region, country),
            };
          })
          .filter(Boolean) as LocationSuggestion[];
      }
    } else {
      // Photon (OpenStreetMap) — worldwide city autocomplete, no API key required
      const photonLang = ["en", "de", "fr"].includes(lang) ? lang : "en";
      const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
        q
      )}&limit=10&lang=${photonLang}`;
      const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const features = Array.isArray(data?.features) ? data.features : [];
        const seen = new Set<string>();
        for (const f of features) {
          const p = (f?.properties || {}) as Record<string, string>;
          const city = p.city || p.name || "";
          const region = p.state || p.county || "";
          const country = p.country || "";
          const countryCode = (p.countrycode || "").toUpperCase();
          if (!city || !country) continue;
          const formatted = buildFormatted(city, region, country);
          const key = formatted.toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);
          results.push({ city, region, country, countryCode, formatted });
          if (results.length >= 7) break;
        }
      }
    }

    cache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, results });
    return NextResponse.json({ results }, { status: 200 });
  } catch {
    return NextResponse.json(
      { results: [], error: "Location suggestions temporarily unavailable." },
      { status: 200 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
