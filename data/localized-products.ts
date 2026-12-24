import type { SupportedLocale } from "@/lib/i18n/config";
import { productsData, type Product } from "./products";

type ProductLocaleOverride = {
  tagline: string;
  shortDescription: string;
};

const PRODUCT_TRANSLATIONS: Partial<
  Record<Exclude<SupportedLocale, "en">, Record<string, ProductLocaleOverride>>
> = {
  hi: {
    omnigrc: {
      tagline: "एकीकृत शासन, जोखिम और अनुपालन प्लेटफॉर्म",
      shortDescription: "एक ही डैशबोर्ड से जोखिम मूल्यांकन, अनुपालन नियंत्रण, नीतियां और ऑडिट तत्परता प्रबंधित करें।",
    },
    getastrav: {
      tagline: "एग्जीक्यूटिव कमांड और एंटरप्राइज़ AI प्लेटफॉर्म",
      shortDescription: "व्यावसायिक निर्णयों और परिचालन दक्षता के लिए बुद्धिमान कमांड सेंटर।",
    },
    "astrobeams-ai": {
      tagline: "AI-संचालित ज्योतिष और मार्गदर्शन प्लेटफॉर्म",
      shortDescription: "उन्नत AI मॉडल द्वारा संचालित व्यक्तिगत ज्योतिषीय विश्लेषण और अंतर्दृष्टि।",
    },
    astrobeams: {
      tagline: "AI-संचालित ज्योतिष और आध्यात्मिक मार्गदर्शन",
      shortDescription: "आधुनिक डिजिटल अनुभव के साथ सटीक कुंडली और आध्यात्मिक मार्गदर्शन।",
    },
    "fashai-universal": {
      tagline: "अंतर्राष्ट्रीय लक्ज़री फैशन और इवेंट्स प्लेटफॉर्म",
      shortDescription: "AI-संचालित खोज और क्यूरेटेड अनुभवों के साथ वैश्विक फैशन और इवेंट इकोसिस्टम।",
    },
  },
  ar: {
    omnigrc: {
      tagline: "منصة موحدة للحوكمة والمخاطر والامتثال",
      shortDescription: "أدِر تقييمات المخاطر وضوابط الامتثال والسياسات وجاهزية التدقيق من لوحة تحكم واحدة.",
    },
    getastrav: {
      tagline: "منصة القيادة التنفيذية والذكاء الاصطناعي للمؤسسات",
      shortDescription: "مركز قيادة ذكي لدعم قرارات الأعمال ورفع الكفاءة التشغيلية.",
    },
    "astrobeams-ai": {
      tagline: "منصة الفلك والإرشاد المدعومة بالذكاء الاصطناعي",
      shortDescription: "تحليلات وإرشادات فلكية مخصصة مدعومة بنماذج الذكاء الاصطناعي المتقدمة.",
    },
    astrobeams: {
      tagline: "إرشاد فلكي وروحي مدعوم بالذكاء الاصطناعي",
      shortDescription: "قراءات دقيقة وإرشاد روحي ضمن تجربة رقمية حديثة.",
    },
    "fashai-universal": {
      tagline: "منصة الأزياء الفاخرة والفعاليات الدولية",
      shortDescription: "منظومة عالمية للأزياء والفعاليات مع اكتشاف ذكي وتجارب منسقة.",
    },
  },
  de: {
    omnigrc: {
      tagline: "Einheitliche Plattform für Governance, Risiko & Compliance",
      shortDescription: "Verwalten Sie Risikobewertungen, Compliance-Kontrollen, Richtlinien und Audit-Bereitschaft zentral.",
    },
    getastrav: {
      tagline: "Executive-Command- & Enterprise-KI-Plattform",
      shortDescription: "Intelligentes Kommandozentrum für datengestützte Entscheidungen und Effizienz.",
    },
    "astrobeams-ai": {
      tagline: "KI-gestützte Astrologie- & Beratungsplattform",
      shortDescription: "Personalisierte astrologische Analysen und Einblicke mit moderner KI.",
    },
    astrobeams: {
      tagline: "KI-gestützte Astrologie & spirituelle Orientierung",
      shortDescription: "Präzise Analysen und Orientierung in einem modernen digitalen Erlebnis.",
    },
    "fashai-universal": {
      tagline: "Internationale Luxusmode- & Event-Plattform",
      shortDescription: "Globales Mode- und Event-Ökosystem mit KI-gestützter Entdeckung.",
    },
  },
  fr: {
    omnigrc: {
      tagline: "Plateforme unifiée de gouvernance, risques et conformité",
      shortDescription: "Pilotez vos évaluations de risques, contrôles de conformité, politiques et audits depuis un tableau de bord unique.",
    },
    getastrav: {
      tagline: "Plateforme de commandement exécutif et d'IA entreprise",
      shortDescription: "Centre de commande intelligent pour les décisions stratégiques et l'efficacité opérationnelle.",
    },
    "astrobeams-ai": {
      tagline: "Plateforme d'astrologie et de guidance propulsée par l'IA",
      shortDescription: "Analyses astrologiques personnalisées alimentées par des modèles d'IA avancés.",
    },
    astrobeams: {
      tagline: "Astrologie et guidance spirituelle propulsées par l'IA",
      shortDescription: "Guidance précise et moderne dans une expérience numérique fluide.",
    },
    "fashai-universal": {
      tagline: "Plateforme internationale de mode de luxe et d'événements",
      shortDescription: "Écosystème mondial de la mode et de l'événementiel avec découverte assistée par IA.",
    },
  },
  es: {
    omnigrc: {
      tagline: "Plataforma unificada de gobernanza, riesgo y cumplimiento",
      shortDescription: "Gestione evaluaciones de riesgo, controles de cumplimiento, políticas y preparación de auditorías desde un solo panel.",
    },
    getastrav: {
      tagline: "Plataforma de mando ejecutivo e IA empresarial",
      shortDescription: "Centro de mando inteligente para decisiones de negocio y eficiencia operativa.",
    },
    "astrobeams-ai": {
      tagline: "Plataforma de astrología y orientación impulsada por IA",
      shortDescription: "Análisis y perspectivas astrológicas personalizadas con modelos avanzados de IA.",
    },
    astrobeams: {
      tagline: "Astrología y orientación espiritual impulsada por IA",
      shortDescription: "Orientación precisa en una experiencia digital moderna.",
    },
    "fashai-universal": {
      tagline: "Plataforma internacional de moda de lujo y eventos",
      shortDescription: "Ecosistema global de moda y eventos con descubrimiento impulsado por IA.",
    },
  },
};

export function getLocalizedProducts(locale: string): Product[] {
  if (locale === "en") return productsData;
  const map = PRODUCT_TRANSLATIONS[locale as Exclude<SupportedLocale, "en">];
  if (!map) return productsData;
  return productsData.map((item) => {
    const override = map[item.slug];
    return override ? { ...item, ...override } : item;
  });
}

export function getLocalizedProductBySlug(locale: string, slug: string): Product | undefined {
  return getLocalizedProducts(locale).find((item) => item.slug === slug);
}
