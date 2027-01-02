import * as React from "react";
import { setRequestLocale } from "next-intl/server";
import { getServiceBySlug } from "@/data/services";
import { WebDevInteractivePage } from "@/components/services/WebDevInteractivePage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const siteUrl = "https://www.aravinnovations.com";
  const localePath = locale === "en" ? "" : `/${locale}`;
  const canonical = `${siteUrl}${localePath}/webdevelopment`;
  const title = "Web and Application Development";
  const description =
    "Innovative Web and App Solutions Tailored for Success. Full-stack responsive web design, custom mobile applications, e-commerce engines, and ongoing maintenance.";
  const shareImage = `${siteUrl}/logo.png`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/webdevelopment`,
        hi: `${siteUrl}/hi/webdevelopment`,
        ar: `${siteUrl}/ar/webdevelopment`,
        de: `${siteUrl}/de/webdevelopment`,
        fr: `${siteUrl}/fr/webdevelopment`,
        es: `${siteUrl}/es/webdevelopment`,
        "x-default": `${siteUrl}/webdevelopment`,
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

export default async function WebDevelopmentDirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const service = getServiceBySlug("web-application-development") || {
    id: "web-application-development",
    slug: "web-application-development",
    title: "Web and Application Development",
    shortTitle: "Web Development",
    eyebrow: "FULL-STACK ENGINEERING",
    description: "Full-stack responsive web design, custom mobile applications, e-commerce engines, and ongoing maintenance.",
    tagline: "Innovative Web and App Solutions Tailored for Success",
    icon: "Code2",
    heroImage: "/images/web-app-main-1.webp",
    businessProblem: { title: "Friction", description: "", painPoints: [] },
    ourSolution: { title: "Solution", description: "", keyPillars: [] },
    capabilities: [],
    process: [],
    technologies: [],
    engagementModels: [],
    relatedCaseStudySlugs: ["enterprise-cloud-transformation"],
    faqs: [],
  };

  return <WebDevInteractivePage service={service as any} />;
}
