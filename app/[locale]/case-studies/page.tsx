import * as React from "react";
import Link from "next/link";
import { getCaseStudies } from "@/lib/cms";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { EmptyState } from "@/components/ui/empty-state";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

export const metadata = {
  title: "Case Studies & Enterprise Results | Arav Innovations",
  description:
    "Explore how Arav Innovations delivers verifiable impact across enterprise cloud architecture, Next.js web applications, SEO expansion, and regulatory compliance globally.",
  alternates: {
    canonical: "https://www.aravinnovations.com/case-studies",
  },
};

export default async function CaseStudiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("CaseStudiesPage");
  const caseStudies = await getCaseStudies(locale);

  return (
    <div className="pt-2 sm:pt-4 pb-8 sm:pb-12 bg-[#FFFDF9] dark:bg-[#16221d] transition-colors duration-300 overflow-x-hidden">
      <BreadcrumbSchema items={[{ name: "Case Studies", url: "/case-studies" }]} />
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-5 sm:space-y-6">
        {/* Header */}
        <div className="w-full space-y-2">
          <ScrollReveal direction="up">
            <Breadcrumb items={[{ label: t("badge") }]} />
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.05}>
            <Badge variant="secondary" size="md">
              {t("badge")}
            </Badge>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="text-[clamp(1.75rem,3.4vw,3rem)] font-extrabold font-display text-[#3A2E27] dark:text-[#FAF5EE] tracking-tight leading-[1.1] xl:whitespace-nowrap">
              {t("title")}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.15}>
            <p className="text-sm sm:text-base lg:text-[17px] text-[#7A6A5F] dark:text-[#B8ACA0] leading-snug max-w-5xl xl:whitespace-nowrap">
              {t("description")}
            </p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        {caseStudies.length === 0 ? (
          <EmptyState
            title="No Case Studies Published Yet"
            description="Our enterprise transformation case studies are currently being updated. Check back soon or contact us to receive custom benchmark reports."
            actionLabel="Request Case Studies"
            actionHref="/contact"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden py-2">
            {caseStudies.map((study, idx) => (
              <ScrollReveal key={study.slug} delay={idx * 0.14} direction="left">
                <CaseStudyCard caseStudy={study} />
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* CTA */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="rounded-3xl bg-[#FBF3EA] dark:bg-[#161310] border border-[#EFE2D6] dark:border-[#1f1f1f] p-7 sm:p-10 text-center w-full max-w-5xl mx-auto space-y-4">
            <h3 className="text-2xl font-bold font-display text-[#3A2E27] dark:text-[#FAF5EE]">
              {t("title")}
            </h3>
            <p className="text-sm text-[#7A6A5F] dark:text-[#B8ACA0]">
              {t("description")}
            </p>
            <Link href="/contact">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Discuss Your Challenge
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
