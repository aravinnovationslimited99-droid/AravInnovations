import * as React from "react";
import { setRequestLocale } from "next-intl/server";
import { getPublishedJobs } from "@/lib/recruitment";
import { CareersClient } from "@/components/careers/CareersClient";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";

export const metadata = {
  title: "Careers & Recruitment | Arav Innovations",
  description:
    "Build what's next with Arav Innovations. Explore current opportunities in AI, engineering, cloud, digital growth, and governance.",
  alternates: {
    canonical: "https://www.aravinnovations.com/careers",
  },
  openGraph: {
    title: "Careers & Recruitment | Arav Innovations",
    description:
      "Join our multidisciplinary engineering, strategy, and governance teams.",
    url: "https://www.aravinnovations.com/careers",
    siteName: "Arav Innovations",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers & Recruitment | Arav Innovations",
    description:
      "Join our multidisciplinary engineering, strategy, and governance teams.",
  },
};

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { jobs, configured } = await getPublishedJobs();

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Careers", url: `/${locale}/careers` }]} />
      <React.Suspense fallback={<div className="min-h-[60vh] bg-[#FEFAF5] dark:bg-[#16221d]" />}>
        <CareersClient initialJobs={jobs} storageConfigured={configured} locale={locale} />
      </React.Suspense>
    </>
  );
}
