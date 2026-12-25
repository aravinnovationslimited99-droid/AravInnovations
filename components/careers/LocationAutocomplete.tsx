"use client";

import * as React from "react";
import { Loader2, MapPin, Search } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { LocationSuggestion } from "@/app/api/locations/autocomplete/route";

interface LocationAutocompleteProps {
  id?: string;
  value: string;
  onChange: (formattedLocation: string, suggestion?: LocationSuggestion) => void;
  required?: boolean;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-[#f7d7b0]/70 dark:bg-[#f15e1c]/30 text-inherit rounded px-0.5 font-bold">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function LocationAutocomplete({
  id = "career-location",
  value,
  onChange,
  required = true,
}: LocationAutocompleteProps) {
  const { locale, tPhrase } = useI18n();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState<LocationSuggestion[]>([]);
  const [activeIdx, setActiveIdx] = React.useState<number>(-1);
  const [errorText, setErrorText] = React.useState<string | null>(null);
  const lastFetchedRef = React.useRef<string>("");
  const justSelectedRef = React.useRef<boolean>(false);

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  React.useEffect(() => {
    if (justSelectedRef.current) {
      justSelectedRef.current = false;
      return;
    }

    const q = value.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setOpen(false);
      setLoading(false);
      setErrorText(null);
      return;
    }

    if (lastFetchedRef.current === `${locale}:${q.toLowerCase()}`) {
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setErrorText(null);
      lastFetchedRef.current = `${locale}:${q.toLowerCase()}`;
      try {
        const res = await fetch(
          `/api/locations/autocomplete?q=${encodeURIComponent(q)}&lang=${encodeURIComponent(locale)}`
        );
        const data = await res.json().catch(() => ({ results: [] }));
        const list = Array.isArray(data?.results) ? (data.results as LocationSuggestion[]) : [];
        setSuggestions(list);
        setActiveIdx(-1);
        if (data?.error) setErrorText(tPhrase("Could not load suggestions. You may type your city manually."));
        setOpen(true);
      } catch {
        setErrorText(tPhrase("Could not load suggestions. You may type your city manually."));
        setSuggestions([]);
        setOpen(true);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [value, locale, tPhrase]);

  const selectSuggestion = (s: LocationSuggestion) => {
    justSelectedRef.current = true;
    onChange(s.formatted, s);
    setOpen(false);
    setActiveIdx(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Enter" && activeIdx >= 0 && suggestions[activeIdx]) {
      e.preventDefault();
      selectSuggestion(suggestions[activeIdx]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <div className="relative">
        <MapPin className="w-4 h-4 text-[#f15e1c] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={`${id}-listbox`}
          required={required}
          autoComplete="off"
          placeholder={tPhrase("Start typing your city (e.g., Nagpur, London, Toronto)")}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            if (!open && e.target.value.trim().length >= 2) setOpen(true);
          }}
          onFocus={() => {
            if (suggestions.length > 0 && value.trim().length >= 2) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="w-full ps-9 pe-9 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
        />
        {loading ? (
          <Loader2 className="w-4 h-4 text-[#f15e1c] animate-spin absolute top-1/2 -translate-y-1/2 end-3 pointer-events-none" />
        ) : (
          <Search className="w-3.5 h-3.5 text-[#4a5c55]/60 absolute top-1/2 -translate-y-1/2 end-3 pointer-events-none" />
        )}
      </div>

      {open && (
        <div
          id={`${id}-listbox`}
          role="listbox"
          className="absolute start-0 end-0 top-full mt-1.5 z-40 rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/15 shadow-xl max-h-64 overflow-y-auto p-1.5"
        >
          {loading && suggestions.length === 0 ? (
            <div className="px-3 py-3 text-xs text-[#4a5c55] dark:text-[#d3eee4] flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#f15e1c]" />
              <span>{tPhrase("Searching cities worldwide...")}</span>
            </div>
          ) : errorText ? (
            <div className="px-3 py-3 text-xs text-[#f15e1c]">{errorText}</div>
          ) : suggestions.length === 0 ? (
            <div className="px-3 py-3 text-xs text-[#4a5c55] dark:text-[#d3eee4]">
              {tPhrase("No matching cities found. You can still enter your location manually.")}
            </div>
          ) : (
            suggestions.map((s, idx) => (
              <button
                key={`${s.formatted}-${idx}`}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                onClick={() => selectSuggestion(s)}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`w-full text-start px-3 py-2.5 rounded-xl flex items-center gap-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? "bg-[#fcebd7] dark:bg-[#f15e1c]/20 text-[#16221D] dark:text-white"
                    : "text-[#16221D] dark:text-white hover:bg-[#FEFAF5] dark:hover:bg-white/5"
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#f15e1c] shrink-0" />
                <span className="truncate">{highlightMatch(s.formatted, value)}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
