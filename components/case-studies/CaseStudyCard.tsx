"use client";

import * as React from "react";
import Image from "next/image";
import { Link, useRouter } from "@/i18n/routing";
import { CaseStudy } from "@/data/case-studies";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/motion/TiltCard";
import { ArrowRight, CheckCircle2, MapPin, Building } from "lucide-react";

function getCaseStudyImage(serviceSlug: string): string {
  switch (serviceSlug) {
    case "it-strategy-implementation":
      return "/images/homepage-services/it-strategy-homepage.webp";
    case "web-app-development":
    case "web-application-development":
      return "/images/homepage-services/web-dev-homepage.webp";
    case "digital-marketing-brand-development":
      return "/images/homepage-services/digital-marketing-homepage.webp";
    default:
      return "/images/homepage-services/it-strategy-homepage.webp";
  }
}

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const router = useRouter();
  const imageSrc = getCaseStudyImage(caseStudy.serviceSlug);

  return (
    <TiltCard
      maxTilt={5}
      scale={1.01}
      className="h-full cursor-pointer"
      onClick={() => router.push(`/case-studies/${caseStudy.slug}`)}
    >
      <div className="h-full flex flex-col justify-between rounded-3xl bg-[#ffffff] dark:bg-[#16221d] border border-[#f7d7b0] dark:border-[#2a3c35] shadow-sm hover:shadow-2xl hover:shadow-[#f15e1c]/12 hover:border-[#f15e1c]/60 dark:hover:border-[#f15e1c]/50 transition-all duration-300 overflow-hidden group">
        <div>
          {/* Visual Storytelling Banner */}
          <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-[#fefaf5] dark:bg-[#1b2823] border-b border-[#f7d7b0]/60 dark:border-[#2a3c35]">
            <Image
              src={imageSrc}
              alt={caseStudy.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1b2823]/45 via-transparent to-transparent" />
            <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
              <Badge variant="secondary" size="sm" className="shadow-sm backdrop-blur-sm">
                {caseStudy.serviceCategory}
              </Badge>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-7 space-y-4">
            {/* Industry & Location */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4a5c55] dark:text-[#d3eee4]">
              <span className="flex items-center gap-1.5 font-medium">
                <Building className="w-3.5 h-3.5 text-[#f15e1c] shrink-0" />
                {caseStudy.clientIndustry}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#f15e1c] shrink-0" />
                {caseStudy.location}
              </span>
            </div>

            {/* Title & Summary */}
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors leading-snug break-words">
                {caseStudy.title}
              </h3>
              <p className="mt-2 text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                {caseStudy.summary}
              </p>
            </div>

            {/* Outcome Highlight Callout */}
            {caseStudy.results && caseStudy.results.length > 0 && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#fefaf5] to-[#f7d7b0]/25 dark:from-[#1b2823] dark:to-[#22332c] border border-[#f7d7b0] dark:border-[#2e936f]/30 flex items-center justify-between gap-3 shadow-xs">
                <div>
                  <span className="text-xl sm:text-2xl font-black font-mono text-[#f15e1c] block leading-tight">
                    {caseStudy.results[0].metric}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#2e936f] block uppercase tracking-wider mt-0.5">
                    {caseStudy.results[0].label}
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#2e936f]/12 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#2e936f]" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-6 sm:px-7 py-4 border-t border-[#f7d7b0]/60 dark:border-[#2a3c35] bg-[#fefaf5]/60 dark:bg-[#1b2823]/40 flex items-center justify-between relative z-20">
          <span className="text-xs font-mono font-semibold text-[#4a5c55] dark:text-[#d3eee4]">
            {caseStudy.client}
          </span>
          <Link
            href={`/case-studies/${caseStudy.slug}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center text-xs sm:text-sm font-extrabold text-[#f15e1c] group-hover:text-[#d8480d] transition-colors gap-1.5 py-1 uppercase tracking-wider"
          >
            <span>Full Case Study</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}
