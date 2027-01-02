import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getPublishedJobBySlug } from "@/lib/recruitment";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Users2,
} from "lucide-react";

interface JobDetailProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: JobDetailProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const job = await getPublishedJobBySlug(slug);
  if (!job) {
    return { title: "Position Not Found | Arav Innovations" };
  }
  const url = `https://www.aravinnovations.com/${locale}/careers/${job.slug}`;
  return {
    title: `${job.title} | Careers | Arav Innovations`,
    description: job.short_description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${job.title} | Arav Innovations`,
      description: job.short_description,
      url,
      siteName: "Arav Innovations",
    },
  };
}

export default async function JobDetailPage({ params }: JobDetailProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const job = await getPublishedJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return (
    <div className="pt-6 pb-16 bg-[#FEFAF5] dark:bg-[#16221d] transition-colors duration-300">
      <BreadcrumbSchema
        items={[
          { name: "Careers", url: `/${locale}/careers` },
          { name: job.title, url: `/${locale}/careers/${job.slug}` },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <Breadcrumb
            items={[
              { label: "Careers", href: `/${locale}/careers` },
              { label: job.title },
            ]}
          />
          <Link
            href={`/${locale}/careers`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a5c55] dark:text-[#d3eee4] hover:text-[#f15e1c] shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Careers
          </Link>
        </div>

        <header className="rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 p-6 sm:p-10 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" size="md">{job.department}</Badge>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FEFAF5] dark:bg-[#16221d] border border-[#f7d7b0] dark:border-white/10 text-[#16221D] dark:text-white">
              {job.work_mode}
            </span>
            <span className="text-xs font-medium text-[#4a5c55] dark:text-[#d3eee4]">
              {job.employment_type}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-[#16221D] dark:text-white leading-tight">
            {job.title}
          </h1>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#4a5c55] dark:text-[#d3eee4]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#f15e1c]" /> {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-[#f15e1c]" /> {job.experience_level}
            </span>
            {typeof job.openings === "number" && job.openings > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Users2 className="w-4 h-4 text-[#f15e1c]" /> {job.openings} Opening{job.openings > 1 ? "s" : ""}
              </span>
            )}
            {job.application_deadline && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#f15e1c]" /> Deadline: {job.application_deadline}
              </span>
            )}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link href={`/${locale}/careers?job=${job.slug}#apply`}>
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Apply Now
              </Button>
            </Link>
            {job.linkedin_url && (
              <a href={job.linkedin_url} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="lg" rightIcon={<ExternalLink className="w-4 h-4" />}>
                  View on LinkedIn
                </Button>
              </a>
            )}
          </div>
        </header>

        <article className="rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 p-6 sm:p-10 space-y-8 shadow-sm">
          <section className="space-y-3">
            <h2 className="text-xl font-bold font-display text-[#16221D] dark:text-white">
              Job Overview
            </h2>
            <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed whitespace-pre-line">
              {job.full_description || job.short_description}
            </p>
          </section>

          {job.responsibilities.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold font-display text-[#16221D] dark:text-white">
                Responsibilities
              </h2>
              <ul className="space-y-2">
                {job.responsibilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                    <CheckCircle2 className="w-4 h-4 text-[#f15e1c] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {job.required_skills.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold font-display text-[#16221D] dark:text-white">
                Required Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {job.required_skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FEFAF5] dark:bg-[#16221d] border border-[#f7d7b0] dark:border-white/10 text-[#16221D] dark:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {job.qualifications.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold font-display text-[#16221D] dark:text-white">
                Qualifications
              </h2>
              <ul className="space-y-2">
                {job.qualifications.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                    <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="pt-6 border-t border-[#f7d7b0]/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#4a5c55] dark:text-[#d3eee4]">
              Ready to take the next step?
            </p>
            <Link href={`/${locale}/careers?job=${job.slug}#apply`}>
              <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Apply for this Position
              </Button>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
