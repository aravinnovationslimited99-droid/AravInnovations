import type { SupportedLocale } from "@/lib/i18n/config";
import { industriesData, type IndustrySolution } from "./industries";

type IndustryLocaleOverride = {
  name: string;
};

const INDUSTRY_TRANSLATIONS: Partial<
  Record<Exclude<SupportedLocale, "en">, Record<string, IndustryLocaleOverride>>
> = {
  hi: {
    "fintech-financial-services": { name: "FinTech और वित्तीय सेवाएं" },
    "b2b-saas-enterprise-tech": { name: "B2B SaaS और एंटरप्राइज़ टेक" },
    "healthcare-healthtech": { name: "हेल्थकेयर और हेल्थटेक" },
    "professional-services-consulting": { name: "प्रोफेशनल सर्विसेज और परामर्श" },
    "ecommerce-retail": { name: "रिटेल और ई-कॉमर्स" },
    "education-edtech": { name: "शिक्षा और एडटेक प्लेटफॉर्म" },
    "manufacturing-industrial-tech": { name: "विनिर्माण और औद्योगिक तकनीक" },
    "realestate-proptech": { name: "रियल एस्टेट और प्रॉपटेक" },
    "logistics-supply-chain": { name: "लॉजिस्टिक्स और सप्लाई चेन" },
    "startups-scaleups": { name: "स्टार्टअप और हाई-ग्रोथ स्केल-अप" },
  },
  ar: {
    "fintech-financial-services": { name: "التكنولوجيا المالية والخدمات المالية" },
    "b2b-saas-enterprise-tech": { name: "SaaS B2B وتقنية المؤسسات" },
    "healthcare-healthtech": { name: "الرعاية الصحية وتكنولوجيا الصحة" },
    "professional-services-consulting": { name: "الخدمات المهنية والاستشارات" },
    "ecommerce-retail": { name: "التجزئة والتجارة الإلكترونية" },
    "education-edtech": { name: "التعليم ومنصات EdTech" },
    "manufacturing-industrial-tech": { name: "التصنيع والتقنية الصناعية" },
    "realestate-proptech": { name: "العقارات وتكنولوجيا العقار" },
    "logistics-supply-chain": { name: "اللوجستيات وسلاسل الإمداد" },
    "startups-scaleups": { name: "الشركات الناشئة والشركات سريعة النمو" },
  },
  de: {
    "fintech-financial-services": { name: "FinTech & Finanzdienstleistungen" },
    "b2b-saas-enterprise-tech": { name: "B2B-SaaS & Enterprise Tech" },
    "healthcare-healthtech": { name: "Gesundheitswesen & HealthTech" },
    "professional-services-consulting": { name: "Professional Services & Beratung" },
    "ecommerce-retail": { name: "Einzelhandel & E-Commerce" },
    "education-edtech": { name: "Bildung & EdTech-Plattformen" },
    "manufacturing-industrial-tech": { name: "Fertigung & Industrietechnik" },
    "realestate-proptech": { name: "Immobilien & PropTech" },
    "logistics-supply-chain": { name: "Logistik & Lieferkette" },
    "startups-scaleups": { name: "Startups & Scale-ups" },
  },
  fr: {
    "fintech-financial-services": { name: "FinTech et services financiers" },
    "b2b-saas-enterprise-tech": { name: "SaaS B2B et tech entreprise" },
    "healthcare-healthtech": { name: "Santé et HealthTech" },
    "professional-services-consulting": { name: "Services professionnels et conseil" },
    "ecommerce-retail": { name: "Commerce de détail et e-commerce" },
    "education-edtech": { name: "Éducation et plateformes EdTech" },
    "manufacturing-industrial-tech": { name: "Industrie et tech industrielle" },
    "realestate-proptech": { name: "Immobilier et PropTech" },
    "logistics-supply-chain": { name: "Logistique et chaîne d'approvisionnement" },
    "startups-scaleups": { name: "Startups et scale-ups en forte croissance" },
  },
  es: {
    "fintech-financial-services": { name: "FinTech y servicios financieros" },
    "b2b-saas-enterprise-tech": { name: "SaaS B2B y tecnología empresarial" },
    "healthcare-healthtech": { name: "Salud y HealthTech" },
    "professional-services-consulting": { name: "Servicios profesionales y consultoría" },
    "ecommerce-retail": { name: "Retail y e-commerce" },
    "education-edtech": { name: "Educación y plataformas EdTech" },
    "manufacturing-industrial-tech": { name: "Manufactura y tecnología industrial" },
    "realestate-proptech": { name: "Bienes raíces y PropTech" },
    "logistics-supply-chain": { name: "Logística y cadena de suministro" },
    "startups-scaleups": { name: "Startups y scale-ups de alto crecimiento" },
  },
};

export function getLocalizedIndustries(locale: string): IndustrySolution[] {
  if (locale === "en") return industriesData;
  const map = INDUSTRY_TRANSLATIONS[locale as Exclude<SupportedLocale, "en">];
  if (!map) return industriesData;
  return industriesData.map((item) => {
    const override = map[item.slug];
    return override ? { ...item, ...override } : item;
  });
}

export function getLocalizedIndustryBySlug(
  locale: string,
  slug: string
): IndustrySolution | undefined {
  return getLocalizedIndustries(locale).find((item) => item.slug === slug);
}
