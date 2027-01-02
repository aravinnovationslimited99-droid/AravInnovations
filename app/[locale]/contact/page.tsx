import * as React from "react";
import { LeadForm } from "@/components/forms/LeadForm";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/motion/TiltCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { companyContactInfo } from "@/data/navigation";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/seo/StructuredData";
import { LocationMapsSection } from "@/components/location/LocationMapsSection";
import { WhatsAppContactButton } from "@/components/ui/WhatsAppContactButton";
import { TelephoneLink } from "@/components/ui/TelephoneLink";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  MapPin,
  Mail,
  Clock,
  Briefcase,
  MessageSquare,
  Sparkles,
  PhoneCall,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const siteUrl = "https://www.aravinnovations.com";
  const localePath = locale === "en" ? "" : `/${locale}`;
  const canonical = `${siteUrl}${localePath}/contact`;
  const title = "Contact Us & Regional Offices";
  const description =
    "Get in touch with Arav Innovations' leadership and practice directors globally to discuss your technology, growth, or staffing requirements.";
  const shareImage = `${siteUrl}/logo.png`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/contact`,
        hi: `${siteUrl}/hi/contact`,
        ar: `${siteUrl}/ar/contact`,
        de: `${siteUrl}/de/contact`,
        fr: `${siteUrl}/fr/contact`,
        es: `${siteUrl}/es/contact`,
        "x-default": `${siteUrl}/contact`,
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

interface ContactPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string; intent?: string }>;
}

export default async function ContactPage({
  params,
  searchParams,
}: ContactPageProps) {
  const { locale } = await params;
  const resolvedSearchParams = (await searchParams) || {};
  const initialService = resolvedSearchParams.service || (resolvedSearchParams.intent === "careers" ? "Careers / Talent Inquiry" : undefined);
  
  setRequestLocale(locale);
  const t = await getTranslations("ContactPage");

  return (
    <div className="pt-4 sm:pt-6 pb-10 sm:pb-14 bg-[#FFFDF9] dark:bg-[#16221d] transition-colors duration-300 overflow-x-hidden">
      <BreadcrumbSchema items={[{ name: "Contact Us", url: "/contact" }]} />
      <LocalBusinessSchema location="both" />
      <div className="w-full px-4 sm:px-8 lg:px-10 xl:px-12 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="w-full space-y-3">
          <ScrollReveal direction="up">
            <Breadcrumb items={[{ label: t("badge") }]} />
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <Badge variant="secondary" size="md">
              {t("badge")}
            </Badge>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h1 className="text-3xl sm:text-4xl lg:text-[38px] xl:text-[44px] font-extrabold font-display text-[#3A2E27] dark:text-[#FAF5EE] tracking-tight lg:whitespace-nowrap">
              {t("title")}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <p className="text-sm sm:text-base lg:text-lg text-[#7A6A5F] dark:text-[#B8ACA0] leading-relaxed lg:whitespace-nowrap">
              {t("description")}
            </p>
          </ScrollReveal>
        </div>

        {/* Intent Quick Navigation Cards (Distinguish Start a Project, Consultation, General Enquiry, Careers) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <a
            href="/contact?intent=project"
            className="p-4 rounded-2xl bg-white dark:bg-[#121212] border border-[#EFE2D6] dark:border-[#1f1f1f] hover:border-[#f15e1c] dark:hover:border-[#f15e1c] transition-all shadow-xs hover:shadow-md text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#f15e1c]/10 text-[#f15e1c] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-[#3A2E27] dark:text-[#FAF5EE] group-hover:text-[#f15e1c] transition-colors">
              Start a Project
            </div>
            <div className="text-[11px] text-[#7A6A5F] dark:text-[#B8ACA0]">New enterprise build</div>
          </a>

          <a
            href="/contact?intent=consultation"
            className="p-4 rounded-2xl bg-white dark:bg-[#121212] border border-[#EFE2D6] dark:border-[#1f1f1f] hover:border-[#2e936f] dark:hover:border-[#2e936f] transition-all shadow-xs hover:shadow-md text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#2e936f]/10 text-[#2e936f] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-[#3A2E27] dark:text-[#FAF5EE] group-hover:text-[#2e936f] transition-colors">
              Consultation
            </div>
            <div className="text-[11px] text-[#7A6A5F] dark:text-[#B8ACA0]">Strategy &amp; Architecture</div>
          </a>

          <a
            href="/contact?intent=enquiry"
            className="p-4 rounded-2xl bg-white dark:bg-[#121212] border border-[#EFE2D6] dark:border-[#1f1f1f] hover:border-[#fab60a] dark:hover:border-[#fab60a] transition-all shadow-xs hover:shadow-md text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#fab60a]/10 text-[#fab60a] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-[#3A2E27] dark:text-[#FAF5EE] group-hover:text-[#fab60a] transition-colors">
              General Enquiry
            </div>
            <div className="text-[11px] text-[#7A6A5F] dark:text-[#B8ACA0]">Partnerships &amp; Media</div>
          </a>

          <a
            href="/careers"
            className="p-4 rounded-2xl bg-white dark:bg-[#121212] border border-[#EFE2D6] dark:border-[#1f1f1f] hover:border-[#f15e1c] dark:hover:border-[#f15e1c] transition-all shadow-xs hover:shadow-md text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#f15e1c]/10 text-[#f15e1c] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <Briefcase className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-[#3A2E27] dark:text-[#FAF5EE] group-hover:text-[#f15e1c] transition-colors">
              Careers &amp; Talent
            </div>
            <div className="text-[11px] text-[#7A6A5F] dark:text-[#B8ACA0]">Join our global pods</div>
          </a>
        </div>

        {/* Main Grid: Left (Info & Offices) | Right (Enquiry Form) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Office Hubs & Direct Channels */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <ScrollReveal direction="left" delay={0.2}>
              <TiltCard maxTilt={4}>
                <div className="p-8 rounded-3xl bg-[#FBF3EA] dark:bg-[#1A1613] border border-[#EFE2D6] dark:border-[#1f1f1f] space-y-6 shadow-xl">
                  <h3 className="text-xl font-bold font-display text-[#3A2E27] dark:text-[#FAF5EE]">
                    Regional Hubs &amp; Addresses
                  </h3>

                  {/* India HQ */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#16221d] border border-[#EFE2D6] dark:border-[#1f1f1f] space-y-3">
                    <div className="flex items-center gap-2 font-bold text-sm text-[#3A2E27] dark:text-[#FAF5EE]">
                      <MapPin className="w-4 h-4 text-[#f15e1c]" />
                      <span>India Headquarters (Gurgaon)</span>
                    </div>
                    <p className="text-xs text-[#7A6A5F] dark:text-[#B8ACA0] leading-relaxed">
                      {companyContactInfo.offices[0].address}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="text-xs font-semibold text-[#3A2E27] dark:text-[#FAF5EE]">
                        Phone:{" "}
                        <TelephoneLink
                          phone={companyContactInfo.phoneIndia}
                          phoneRaw={companyContactInfo.phoneIndiaRaw}
                          location="contact_office_india"
                        />
                      </div>
                      <WhatsAppContactButton
                        region="india"
                        location="contact_office_india"
                        variant="compact"
                        label="WhatsApp HQ"
                      />
                    </div>
                  </div>

                  {/* UAE Hub */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#16221d] border border-[#EFE2D6] dark:border-[#1f1f1f] space-y-3">
                    <div className="flex items-center gap-2 font-bold text-sm text-[#3A2E27] dark:text-[#FAF5EE]">
                      <MapPin className="w-4 h-4 text-[#f15e1c]" />
                      <span>UAE &amp; Middle East Hub (Dubai)</span>
                    </div>
                    <p className="text-xs text-[#7A6A5F] dark:text-[#B8ACA0] leading-relaxed">
                      {companyContactInfo.offices[1].address}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="text-xs font-semibold text-[#3A2E27] dark:text-[#FAF5EE]">
                        Phone:{" "}
                        <TelephoneLink
                          phone={companyContactInfo.phoneUAE}
                          phoneRaw={companyContactInfo.phoneUAERaw}
                          location="contact_office_uae"
                        />
                      </div>
                      <WhatsAppContactButton
                        region="uae"
                        location="contact_office_uae"
                        variant="compact"
                        label="WhatsApp Dubai"
                      />
                    </div>
                  </div>

                  {/* Direct Emails */}
                  <div className="pt-2 space-y-2.5 text-xs text-[#7A6A5F] dark:text-[#B8ACA0] border-t border-[#EFE2D6] dark:border-[#1f1f1f]">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#f15e1c]" />
                      <span className="font-semibold text-[#3A2E27] dark:text-[#FAF5EE]">General Inquiries:</span>
                      <a href={`mailto:${companyContactInfo.email}`} className="text-[#f15e1c] hover:underline">
                        {companyContactInfo.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#f15e1c]" />
                      <span className="font-semibold text-[#3A2E27] dark:text-[#FAF5EE]">Sales &amp; New Business:</span>
                      <a href={`mailto:${companyContactInfo.salesEmail}`} className="text-[#f15e1c] hover:underline">
                        {companyContactInfo.salesEmail}
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>

            {/* Response Guarantee Box */}
            <ScrollReveal direction="left" delay={0.3}>
              <div className="p-6 rounded-3xl bg-white dark:bg-[#16221d] border border-[#EFE2D6] dark:border-[#1f1f1f] shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f15e1c]">
                  <Clock className="w-4 h-4" />
                  <span>Response SLA</span>
                </div>
                <p className="text-xs text-[#7A6A5F] dark:text-[#B8ACA0] leading-relaxed">
                  All inquiries submitted during standard business hours (IST / GST) receive an executive acknowledgment and preliminary review within 4 business hours.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Service-Aware Enquiry Form */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <ScrollReveal direction="up" delay={0.1}>
              <LeadForm source="contact_page" initialService={initialService} />
            </ScrollReveal>
          </div>
        </div>

        {/* Working India & UAE Location Maps Section */}
        <LocationMapsSection />
      </div>
    </div>
  );
}

