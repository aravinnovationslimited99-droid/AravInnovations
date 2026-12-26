"use client";

import * as React from "react";
import {
  CheckCircle2,
  Eye,
  FileText,
  History,
  RefreshCw,
  RotateCcw,
  Save,
  UploadCloud,
} from "lucide-react";
import { useSiteContent } from "@/lib/site-content";

interface CmsBlockRow {
  id: string;
  content_key: string;
  content_type: string;
  locale: string;
  status: string;
  version: number;
  updated_at: string;
  published_at: string | null;
}

interface CmsVersionRow {
  id: string;
  content_key: string;
  locale: string;
  version_number: number;
  change_note: string | null;
  created_by: string | null;
  created_at: string;
  payload: Record<string, unknown>;
}

export function ContentVersioningPanel() {
  const { content, publishContentToCms, reloadPublishedContent } = useSiteContent();
  const [blocks, setBlocks] = React.useState<CmsBlockRow[]>([]);
  const [versions, setVersions] = React.useState<CmsVersionRow[]>([]);
  const [selectedKey, setSelectedKey] = React.useState("site_content");
  const [selectedLocale, setSelectedLocale] = React.useState("global");
  const [changeNote, setChangeNote] = React.useState("Admin content update");
  const [busy, setBusy] = React.useState(false);
  const [feedback, setFeedback] = React.useState<string | null>(null);
  const [previewMode, setPreviewMode] = React.useState<"desktop" | "mobile">("desktop");

  const loadBlocksAndVersions = React.useCallback(async () => {
    try {
      const [blocksRes, verRes] = await Promise.all([
        fetch(`/api/admin/cms/blocks?locale=${encodeURIComponent(selectedLocale)}`),
        fetch(
          `/api/admin/cms/versions?content_key=${encodeURIComponent(selectedKey)}&locale=${encodeURIComponent(selectedLocale)}`
        ),
      ]);
      if (blocksRes.ok) {
        const bData = await blocksRes.json();
        setBlocks(bData.blocks || []);
      }
      if (verRes.ok) {
        const vData = await verRes.json();
        setVersions(vData.versions || []);
      }
    } catch {
      // ignore
    }
  }, [selectedKey, selectedLocale]);

  React.useEffect(() => {
    void Promise.resolve().then(() => loadBlocksAndVersions());
  }, [loadBlocksAndVersions]);

  const handlePublishAll = async (publish: boolean) => {
    setBusy(true);
    setFeedback(null);
    const ok = await publishContentToCms("all", changeNote, publish);
    setBusy(false);
    setFeedback(
      ok
        ? publish
          ? "All website content published to Supabase CMS."
          : "Draft snapshot saved to Supabase CMS."
        : "Unable to reach Supabase CMS (saved locally)."
    );
    await loadBlocksAndVersions();
  };

  const handleRestoreVersion = async (versionId: string, publish: boolean) => {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/cms/versions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version_id: versionId, publish }),
      });
      if (res.ok) {
        await reloadPublishedContent();
        await loadBlocksAndVersions();
        setFeedback(publish ? "Restored & published version!" : "Restored version as draft.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#F15E1C]" />
            Content Blocks, Drafts & Version History
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
            Publish structured website content to Supabase CMS, compare versions, preview desktop/mobile, and roll back safely.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => handlePublishAll(false)}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-700 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            Save Draft Snapshot
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handlePublishAll(true)}
            className="px-4 py-2 rounded-xl bg-[#F15E1C] hover:bg-[#d84d0e] text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <UploadCloud className="w-4 h-4" />
            Publish All Content
          </button>
        </div>
      </div>

      {feedback && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-[#2E936F] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {feedback}
        </div>
      )}

      {/* Snapshot Control + Preview Toggle */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-[#16221D] dark:text-white">
            Snapshot & Scope
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-neutral-500 block mb-1">Locale Scope</label>
              <select
                value={selectedLocale}
                onChange={(e) => setSelectedLocale(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
              >
                <option value="global">Global (All Locales)</option>
                <option value="en">English (en)</option>
                <option value="hi">Hindi (hi)</option>
                <option value="ar">Arabic (ar)</option>
                <option value="de">German (de)</option>
                <option value="fr">French (fr)</option>
                <option value="es">Spanish (es)</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-neutral-500 block mb-1">Content Key</label>
              <select
                value={selectedKey}
                onChange={(e) => setSelectedKey(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
              >
                <option value="site_content">site_content (Full Site Content)</option>
                <option value="site_config">site_config (Design & Feature Flags)</option>
                <option value="hero">hero</option>
                <option value="footer">footer</option>
                <option value="seo">seo</option>
                <option value="chatbot_kb">chatbot_kb</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-neutral-500 block mb-1">Change Note</label>
              <input
                type="text"
                value={changeNote}
                onChange={(e) => setChangeNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800"
              />
            </div>
          </div>
        </div>

        {/* Live Hero Preview */}
        <div className="lg:col-span-2 bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#16221D] dark:text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#2E936F]" />
              Live Hero & Footer Content Preview
            </h3>
            <div className="flex items-center gap-1.5 bg-[#FEFAF5] dark:bg-neutral-950 p-1 rounded-xl border border-[#F7D7B0]/60">
              <button
                type="button"
                onClick={() => setPreviewMode("desktop")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  previewMode === "desktop" ? "bg-[#16221D] text-white" : "text-neutral-500"
                }`}
              >
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("mobile")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  previewMode === "mobile" ? "bg-[#16221D] text-white" : "text-neutral-500"
                }`}
              >
                Mobile (375px)
              </button>
            </div>
          </div>

          <div
            className={`mx-auto rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0] p-5 transition-all ${
              previewMode === "mobile" ? "max-w-[375px]" : "w-full"
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#F15E1C]">
              {content.hero.eyebrow}
            </span>
            <h4 className="text-lg font-extrabold text-[#16221D] dark:text-white mt-1">
              {content.hero.title}
            </h4>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
              {content.hero.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-3 py-1.5 rounded-full bg-[#F15E1C] text-white text-[11px] font-bold">
                {content.hero.primaryCtaText}
              </span>
              <span className="px-3 py-1.5 rounded-full border border-[#2E936F] text-[#2E936F] text-[11px] font-bold">
                {content.hero.secondaryCtaText}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Published Blocks & Version History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-[#16221D] dark:text-white">
              CMS Blocks ({blocks.length})
            </h3>
            <button
              type="button"
              onClick={loadBlocksAndVersions}
              className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {blocks.length === 0 ? (
              <p className="text-xs text-neutral-500 py-6 text-center">
                No CMS blocks published for this locale yet. Click &quot;Publish All Content&quot; to create the initial snapshot.
              </p>
            ) : (
              blocks.map((b) => (
                <div
                  key={b.id}
                  className="p-3 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-bold text-[#16221D] dark:text-white">{b.content_key}</p>
                    <p className="text-[11px] text-neutral-500">
                      v{b.version} · {b.content_type} · {new Date(b.updated_at).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      b.status === "published"
                        ? "bg-emerald-100 text-[#2E936F]"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-[#16221D] dark:text-white mb-3 flex items-center gap-2">
            <History className="w-4 h-4 text-[#F15E1C]" />
            Version History ({selectedKey})
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {versions.length === 0 ? (
              <p className="text-xs text-neutral-500 py-6 text-center">
                No version snapshots recorded for `{selectedKey}` yet.
              </p>
            ) : (
              versions.map((v) => (
                <div
                  key={v.id}
                  className="p-3 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-[#16221D] dark:text-white">
                      v{v.version_number} — {v.change_note || "Snapshot"}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">
                      {v.created_by || "admin"} · {new Date(v.created_at).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleRestoreVersion(v.id, true)}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-[#16221D] text-white text-[11px] font-bold inline-flex items-center gap-1 hover:bg-[#F15E1C] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Restore
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
