"use client";

import * as React from "react";
import {
  CheckCircle2,
  Layout,
  Palette,
  RotateCcw,
  Save,
  Sparkles,
  Type,
  UploadCloud,
} from "lucide-react";
import {
  defaultBrandColors,
  defaultDesignTokens,
  useSiteConfig,
} from "@/lib/site-config";

const APPROVED_FONTS = [
  "Plus Jakarta Sans",
  "Inter",
  "DM Sans",
  "Outfit",
  "Manrope",
  "Cairo",
  "Noto Sans Devanagari",
];

function hexLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 0.5;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function DesignStudioPanel() {
  const {
    config,
    updateConfig,
    updateDesignTokens,
    publishConfigToCms,
    resetConfig,
  } = useSiteConfig();
  const [saving, setSaving] = React.useState(false);
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [changeNote, setChangeNote] = React.useState("Design Studio update");

  const tokens = config.designTokens || defaultDesignTokens;
  const colors = config.brandColors || defaultBrandColors;

  const bgLum = hexLuminance(tokens.creamBg || "#FEFAF5");
  const textLum = hexLuminance(tokens.darkCharcoal || "#16221D");
  const contrastRatio = (Math.max(bgLum, textLum) + 0.05) / (Math.min(bgLum, textLum) + 0.05);
  const lowContrastWarning = contrastRatio < 4.5;

  const handlePublish = async (publish: boolean) => {
    setSaving(true);
    setStatusMsg(null);
    const ok = await publishConfigToCms(changeNote, publish);
    setSaving(false);
    setStatusMsg(
      ok
        ? publish
          ? "Design tokens published live to Supabase CMS."
          : "Design tokens saved as CMS draft."
        : "Saved locally (Supabase CMS unavailable or unauthenticated)."
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#F15E1C]" />
            Design Studio & Brand Tokens
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
            Centralized typography, brand colors, layout spacing, and component styling propagated across the public site.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              updateConfig("brandColors", defaultBrandColors);
              updateDesignTokens(defaultDesignTokens);
              setStatusMsg("Restored Arav Innovations brand defaults.");
            }}
            className="px-3.5 py-2 rounded-xl border border-[#F7D7B0] dark:border-neutral-700 text-xs font-bold text-[#16221D] dark:text-white hover:border-[#F15E1C] inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Brand Defaults
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handlePublish(false)}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-700 text-xs font-bold text-[#16221D] dark:text-white hover:border-[#F15E1C] inline-flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handlePublish(true)}
            className="px-4 py-2 rounded-xl bg-[#F15E1C] hover:bg-[#d84d0e] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
          >
            <UploadCloud className="w-4 h-4" />
            {saving ? "Publishing..." : "Publish Design"}
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-[#2E936F] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {statusMsg}
        </div>
      )}

      {lowContrastWarning && (
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 text-xs font-semibold text-amber-800 dark:text-amber-300">
          Accessibility Notice: Background and text colors have contrast ratio {contrastRatio.toFixed(1)}:1 (recommended 4.5:1+).
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Typography */}
        <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 space-y-4">
          <h3 className="text-base font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <Type className="w-4 h-4 text-[#F15E1C]" />
            Typography & Fonts
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-neutral-600 dark:text-neutral-400 block mb-1">
                Heading Font
              </label>
              <select
                value={tokens.headingFont}
                onChange={(e) => updateDesignTokens({ headingFont: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
              >
                {APPROVED_FONTS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-neutral-600 dark:text-neutral-400 block mb-1">
                Body Font
              </label>
              <select
                value={tokens.bodyFont}
                onChange={(e) => updateDesignTokens({ bodyFont: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
              >
                {APPROVED_FONTS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="font-semibold text-neutral-600 dark:text-neutral-400 block mb-1">
                  Base Size ({tokens.baseFontSize}px)
                </label>
                <input
                  type="range"
                  min={14}
                  max={19}
                  value={tokens.baseFontSize}
                  onChange={(e) => updateDesignTokens({ baseFontSize: Number(e.target.value) })}
                  className="w-full accent-[#F15E1C]"
                />
              </div>
              <div>
                <label className="font-semibold text-neutral-600 dark:text-neutral-400 block mb-1">
                  Heading Weight
                </label>
                <select
                  value={tokens.headingWeight}
                  onChange={(e) => updateDesignTokens({ headingWeight: e.target.value as "600" | "700" | "800" })}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
                >
                  <option value="600">SemiBold (600)</option>
                  <option value="700">Bold (700)</option>
                  <option value="800">ExtraBold (800)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Colors */}
        <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 space-y-4">
          <h3 className="text-base font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#2E936F]" />
            Brand Palette
          </h3>
          <div className="space-y-3 text-xs">
            {[
              { label: "Primary Orange", key: "primary" as const, val: colors.primary },
              { label: "Secondary Green", key: "secondary" as const, val: colors.secondary },
              { label: "Peach Accent", key: "peach" as const, val: colors.peach },
              { label: "Gold Highlight", key: "gold" as const, val: colors.gold },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                  {item.label}
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={item.val}
                    onChange={(e) =>
                      updateConfig("brandColors", { ...colors, [item.key]: e.target.value })
                    }
                    className="w-8 h-8 rounded-lg border border-neutral-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={item.val}
                    onChange={(e) =>
                      updateConfig("brandColors", { ...colors, [item.key]: e.target.value })
                    }
                    className="w-24 px-2 py-1.5 rounded-lg bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 font-mono text-[11px]"
                  />
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                Warm Cream Surface
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={tokens.creamBg}
                  onChange={(e) => updateDesignTokens({ creamBg: e.target.value })}
                  className="w-8 h-8 rounded-lg border border-neutral-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={tokens.creamBg}
                  onChange={(e) => updateDesignTokens({ creamBg: e.target.value })}
                  className="w-24 px-2 py-1.5 rounded-lg bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 font-mono text-[11px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Layout & Components */}
        <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 space-y-4">
          <h3 className="text-base font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <Layout className="w-4 h-4 text-[#F15E1C]" />
            Layout, Radius & Preview
          </h3>
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="font-semibold text-neutral-600 dark:text-neutral-400 block mb-1">
                  Corner Radius
                </label>
                <select
                  value={tokens.borderRadius}
                  onChange={(e) =>
                    updateDesignTokens({
                      borderRadius: e.target.value as "sm" | "md" | "lg" | "xl" | "2xl",
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
                >
                  <option value="sm">Compact (sm)</option>
                  <option value="md">Balanced (md)</option>
                  <option value="lg">Soft (lg)</option>
                  <option value="xl">Enterprise (xl)</option>
                  <option value="2xl">Pill-Card (2xl)</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-neutral-600 dark:text-neutral-400 block mb-1">
                  Container Width
                </label>
                <select
                  value={tokens.containerMaxWidth}
                  onChange={(e) =>
                    updateDesignTokens({
                      containerMaxWidth: e.target.value as "1200px" | "1280px" | "1360px" | "1440px",
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
                >
                  <option value="1200px">1200px</option>
                  <option value="1280px">1280px (Default)</option>
                  <option value="1360px">1360px</option>
                  <option value="1440px">1440px</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-semibold text-neutral-600 dark:text-neutral-400 block mb-1">
                Change Note (Version History)
              </label>
              <input
                type="text"
                value={changeNote}
                onChange={(e) => setChangeNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
              />
            </div>

            {/* Live Token Preview */}
            <div
              className="p-4 rounded-xl border border-[#F7D7B0]"
              style={{
                backgroundColor: tokens.creamBg,
                color: tokens.darkCharcoal,
                fontFamily: tokens.bodyFont,
              }}
            >
              <p
                className="text-sm mb-1"
                style={{ fontFamily: tokens.headingFont, fontWeight: tokens.headingWeight }}
              >
                Live Brand Preview
              </p>
              <p className="text-xs opacity-80 mb-3">
                Enterprise technology & strategy built for measurable outcomes.
              </p>
              <div className="flex gap-2">
                <span
                  className="px-3 py-1.5 rounded-full text-white text-[11px] font-bold"
                  style={{ backgroundColor: colors.primary }}
                >
                  Primary CTA
                </span>
                <span
                  className="px-3 py-1.5 rounded-full text-white text-[11px] font-bold"
                  style={{ backgroundColor: colors.secondary }}
                >
                  Secondary
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={resetConfig}
              className="w-full py-2 text-[11px] font-semibold text-neutral-500 hover:text-red-600 transition-colors"
            >
              Reset Entire Site Config to Factory Defaults
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
