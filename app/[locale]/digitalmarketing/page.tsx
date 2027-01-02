import * as React from "react";
import { setRequestLocale } from "next-intl/server";
import { getServiceBySlug } from "@/data/services";
import { DigitalMarketingInteractivePage } from "@/components/services/DigitalMarketingInteractivePage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const siteUrl = "https://www.aravinnovations.com";
  const localePath = locale === "en" ? "" : `/${locale}`;
  const canonical = `${siteUrl}${localePath}/digitalmarketing`;
  const title = "Digital Marketing & Brand Development";
  const description =
    "Building Brands, Driving Growth. Omnichannel performance marketing, technical SEO, high-intent campaign management, and closed-loop ROI optimization.";
  const shareImage = `${siteUrl}/logo.png`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/digitalmarketing`,
        hi: `${siteUrl}/hi/digitalmarketing`,
        ar: `${siteUrl}/ar/digitalmarketing`,
        de: `${siteUrl}/de/digitalmarketing`,
        fr: `${siteUrl}/fr/digitalmarketing`,
        es: `${siteUrl}/es/digitalmarketing`,
        "x-default": `${siteUrl}/digitalmarketing`,
      },
    },
    openGraph: {
      title: `${title} | Arav Innovations`,
      description,
      url: canonical,
      siteName: "Arav Innovations",
      type: "website",
      images: [
        {
          url: shareImage,
          width: 2484,
          height: 740,
          type: "image/png",
          alt: "Arav Innovations",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Arav Innovations`,
      description,
      images: [shareImage],
    },
  };
}

export default async function DigitalMarketingDirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const service = getServiceBySlug("digital-marketing-brand-development") || {
    id: "digital-marketing-brand-development",
    slug: "digital-marketing-brand-development",
    title: "Digital Marketing and Brand Development",
    shortTitle: "Digital Marketing",
    eyebrow: "GROWTH & PERFORMANCE",
    description: "Omnichannel performance marketing, technical SEO, and high-intent campaign management.",
    tagline: "Building Brands, Driving Growth",
    icon: "TrendingUp",
    heroImage: "/images/digital-marketing-bg.webp",
    businessProblem: { title: "Friction", description: "", painPoints: [] },
    ourSolution: { title: "Solution", description: "", keyPillars: [] },
    capabilities: [],
    process: [],
    technologies: [],
    engagementModels: [],
    relatedCaseStudySlugs: ["full-funnel-b2b-demand-generation"],
    faqs: [],
  };

  return <DigitalMarketingInteractivePage service={service as any} />;
}
