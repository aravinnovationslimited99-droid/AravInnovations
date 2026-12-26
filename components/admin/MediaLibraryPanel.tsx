"use client";

import * as React from "react";
import {
  Copy,
  Film,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";

interface MediaAsset {
  id: string;
  file_name: string;
  public_url: string;
  mime_type: string;
  file_size_bytes: number;
  title: string | null;
  alt_text: string | null;
  description: string | null;
  created_at: string;
}

export function MediaLibraryPanel() {
  const [assets, setAssets] = React.useState<MediaAsset[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [typeFilter, setTypeFilter] = React.useState<"all" | "image" | "video">("all");
  const [search, setSearch] = React.useState("");
  const [uploading, setUploading] = React.useState(false);
  const [videoUrl, setVideoUrl] = React.useState("");
  const [assetTitle, setAssetTitle] = React.useState("");
  const [assetAlt, setAssetAlt] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const loadAssets = React.useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (typeFilter !== "all") params.set("type", typeFilter);
      if (search.trim()) params.set("q", search.trim());
      const res = await fetch(`/api/admin/media?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setAssets(data.assets || []);
      }
    } finally {
      setLoading(false);
    }
  }, [typeFilter, search]);

  React.useEffect(() => {
    const t = setTimeout(loadAssets, 150);
    return () => clearTimeout(t);
  }, [loadAssets]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      const form = new FormData();
      form.append("file", file);
      if (assetTitle.trim()) form.append("title", assetTitle.trim());
      if (assetAlt.trim()) form.append("alt_text", assetAlt.trim());
      const res = await fetch("/api/admin/media", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Upload failed");
      } else {
        setAssetTitle("");
        setAssetAlt("");
        await loadAssets();
      }
    } catch {
      setErrorMsg("Network error during upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAddExternalVideo = async () => {
    if (!videoUrl.trim()) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          public_url: videoUrl.trim(),
          title: assetTitle.trim() || "External Video",
          alt_text: assetAlt.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to register video URL");
      } else {
        setVideoUrl("");
        setAssetTitle("");
        setAssetAlt("");
        await loadAssets();
      }
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setAssets((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#16221D] dark:text-white">
            Media & Video Library
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
            Upload images (WebP, PNG, JPG, sanitized SVG) and manage videos in Supabase Storage (`cms-media`).
          </p>
        </div>
        <button
          type="button"
          onClick={loadAssets}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-800 text-xs font-bold self-start"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-[#F15E1C]" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Upload & External Video Registration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#F15E1C]">
            Upload Image or Video File
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={assetTitle}
              onChange={(e) => setAssetTitle(e.target.value)}
              placeholder="Title (optional)"
              className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
            />
            <input
              type="text"
              value={assetAlt}
              onChange={(e) => setAssetAlt(e.target.value)}
              placeholder="Accessible Alt Text"
              className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
            />
          </div>
          <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-[#F7D7B0] hover:border-[#F15E1C] bg-[#FEFAF5] dark:bg-neutral-950 cursor-pointer text-xs font-bold text-[#16221D] dark:text-white transition-colors">
            <Upload className="w-4 h-4 text-[#F15E1C]" />
            {uploading ? "Uploading..." : "Choose Image / MP4 / WebM to Upload"}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml,video/mp4,video/webm"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2E936F]">
            Add External Video URL
          </p>
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://cdn.example.com/hero-showcase.mp4"
            className="w-full px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
          />
          <button
            type="button"
            disabled={uploading || !videoUrl.trim()}
            onClick={handleAddExternalVideo}
            className="w-full py-2.5 rounded-xl bg-[#2E936F] hover:bg-[#247759] text-white text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            Register Video Asset
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          {errorMsg}
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {[
            { id: "all", label: "All Assets" },
            { id: "image", label: "Images" },
            { id: "video", label: "Videos" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTypeFilter(f.id as "all" | "image" | "video")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border ${
                typeFilter === f.id
                  ? "bg-[#16221D] text-white border-[#16221D]"
                  : "bg-white dark:bg-neutral-900 border-[#F7D7B0]/70 dark:border-neutral-800"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename, title, alt..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
          />
        </div>
      </div>

      {/* Grid */}
      {assets.length === 0 ? (
        <div className="p-10 text-center bg-white dark:bg-neutral-900 rounded-2xl border border-[#F7D7B0]/70 dark:border-neutral-800 text-sm text-neutral-500">
          {loading ? "Loading media assets..." : "No media assets uploaded yet."}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {assets.map((asset) => {
            const isVideo = asset.mime_type?.startsWith("video/");
            return (
              <div
                key={asset.id}
                className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="h-40 bg-[#FEFAF5] dark:bg-neutral-950 flex items-center justify-center overflow-hidden relative">
                  {isVideo ? (
                    <video
                      src={asset.public_url}
                      muted
                      playsInline
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset.public_url}
                      alt={asset.alt_text || asset.file_name}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold inline-flex items-center gap-1">
                    {isVideo ? <Film className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {isVideo ? "VIDEO" : "IMAGE"}
                  </span>
                </div>
                <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#16221D] dark:text-white truncate">
                      {asset.title || asset.file_name}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">
                      {asset.alt_text || "No alt text"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F7D7B0]/40 dark:border-neutral-800">
                    <button
                      type="button"
                      onClick={() => copyUrl(asset.id, asset.public_url)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 text-[11px] font-bold inline-flex items-center gap-1 hover:border-[#F15E1C]"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedId === asset.id ? "Copied" : "Copy URL"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(asset.id)}
                      className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
