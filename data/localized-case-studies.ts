import type { SupportedLocale } from "@/lib/i18n/config";
import { caseStudiesData, type CaseStudy } from "./case-studies";

type CaseStudyLocaleOverride = {
  title: string;
  clientIndustry: string;
  serviceCategory: string;
  summary: string;
  challenge: string;
  objective: string;
  approach: string;
  solution: string;
};

const CASE_STUDY_TRANSLATIONS: Partial<
  Record<Exclude<SupportedLocale, "en">, Record<string, CaseStudyLocaleOverride>>
> = {
  hi: {
    "enterprise-cloud-transformation": {
      title: "एंटरप्राइज़ क्लाउड माइग्रेशन और आर्किटेक्चर ब्लूप्रिंट",
      clientIndustry: "फाइनेंशियल टेक्नोलॉजी और लॉजिस्टिक्स",
      serviceCategory: "IT रणनीति और कार्यान्वयन",
      summary: "क्लाउड माइग्रेशन पैटर्न, कंटेनराइज्ड माइक्रोसर्विसेज और इन्फ्रास्ट्रक्चर गवर्नेंस को दर्शाने वाला इंजीनियरिंग ब्लूप्रिंट।",
      challenge: "विखंडित लेगेसी आर्किटेक्चर, उच्च सर्वर रखरखाव लागत और असंगत परिनियोजन वर्कफ़्लो का सामना कर रहे संगठन।",
      objective: "स्वचालित फेलओवर, कंटेनर ऑर्केस्ट्रेशन और क्लाउड लागत शासन के साथ एक लचीला मल्टी-क्लाउड फ्रेमवर्क तैयार करना।",
      approach: "4-सप्ताह की संरचित आर्किटेक्चरल खोज, AWS पर Kubernetes लक्ष्य टोपोलॉजी और चरणबद्ध डेटाबेस माइग्रेशन योजना।",
      solution: "स्वचालित CI/CD पाइपलाइनों और मल्टी-रीजन बैकअप फेलओवर के साथ मॉड्यूलर माइक्रोसर्विसेज आर्किटेक्चर।",
    },
    "saas-portal-engineering": {
      title: "हाई-परफॉर्मेंस वेब प्लेटफॉर्म और पोर्टल इंजीनियरिंग ब्लूप्रिंट",
      clientIndustry: "एंटरप्राइज़ SaaS और डिजिटल कॉमर्स",
      serviceCategory: "वेब और ऐप डेवलपमेंट",
      summary: "आधुनिक वेब प्लेटफॉर्म, सुरक्षित ग्राहक पोर्टल और स्केलेबल API के लिए इंजीनियरिंग ब्लूप्रिंट।",
      challenge: "धीमे पृष्ठ लोड समय, असंगत मोबाइल अनुभव और जटिल उपयोगकर्ता वर्कफ़्लो जो रूपांतरण को कम करते हैं।",
      objective: "तेज़ गति, उच्च उपलब्धता और सहज बहु-डिवाइस UX के साथ एक आधुनिक प्लेटफॉर्म बनाना।",
      approach: "Next.js आधारित फ्रंटएंड, मॉड्यूलर API लेयर, स्वचालित परीक्षण और क्लाउड-नेटिव परिनियोजन।",
      solution: "उच्च प्रदर्शन, सुरक्षा नियंत्रण और वास्तविक समय एनालिटिक्स के साथ स्केलेबल वेब प्लेटफॉर्म।",
    },
    "b2b-demand-generation": {
      title: "फुल-फनल B2B ग्रोथ और तकनीकी SEO रणनीति ब्लूप्रिंट",
      clientIndustry: "B2B टेक्नोलॉजी और प्रोफेशनल सर्विसेज",
      serviceCategory: "डिजिटल मार्केटिंग और ब्रांड डेवलपमेंट",
      summary: "उच्च-इरादे वाले ऑर्गेनिक ट्रैफ़िक और योग्य B2B पाइपलाइन निर्माण के लिए फुल-फनल रणनीति।",
      challenge: "सीमित ऑर्गेनिक दृश्यता, उच्च ग्राहक अधिग्रहण लागत और असंगत लीड गुणवत्ता।",
      objective: "तकनीकी SEO, सामग्री रणनीति और डेटा-संचालित अभियान अनुकूलन के माध्यम से मापने योग्य पाइपलाइन बनाना।",
      approach: "तकनीकी ऑडिट, कीवर्ड मैपिंग, रूपांतरण फ़नल डिज़ाइन और बहु-चैनल एट्रिब्यूशन सेटअप।",
      solution: "निरंतर ऑर्गेनिक वृद्धि और योग्य लीड प्रवाह के लिए एकीकृत ग्रोथ इंजन।",
    },
  },
  ar: {
    "enterprise-cloud-transformation": {
      title: "مخطط الترحيل السحابي والهندسة المعمارية للمؤسسات",
      clientIndustry: "التكنولوجيا المالية واللوجستيات",
      serviceCategory: "استراتيجية وتنفيذ تقنية المعلومات",
      summary: "مخطط هندسي يوضح أنماط الترحيل السحابي والخدمات المصغرة المعبأة وحوكمة البنية التحتية.",
      challenge: "مؤسسات تواجه بنية قديمة مجزأة وارتفاع تكاليف صيانة الخوادم وعدم توافق عمليات النشر.",
      objective: "تصميم إطار سحابي متعدد مرن مع تبديل تلقائي وحوكمة لتكاليف السحابة.",
      approach: "اكتشاف معماري منظم لمدة 4 أسابيع، وبنية Kubernetes على AWS، وخطة ترحيل تدريجي لقواعد البيانات.",
      solution: "بنية خدمات مصغرة معيارية مع خطوط CI/CD تلقائية ونسخ احتياطي متعدد المناطق.",
    },
    "saas-portal-engineering": {
      title: "مخطط هندسة منصات الويب والبوابات عالية الأداء",
      clientIndustry: "برمجيات SaaS المؤسسية والتجارة الرقمية",
      serviceCategory: "تطوير الويب والتطبيقات",
      summary: "مخطط هندسي لبناء منصات ويب حديثة وبوابات عملاء آمنة وواجهات API قابلة للتوسع.",
      challenge: "بطء تحميل الصفحات وعدم اتساق تجربة الجوال وتعقيد سير العمل الذي يقلل التحويلات.",
      objective: "بناء منصة حديثة سريعة وعالية التوافر ومتجاوبة مع جميع الأجهزة.",
      approach: "واجهة أمامية بـ Next.js، وطبقة API معيارية، واختبارات تلقائية ونشر سحابي.",
      solution: "منصة ويب قابلة للتوسع مع ضوابط أمنية قوية وتحليلات فورية.",
    },
    "b2b-demand-generation": {
      title: "مخطط استراتيجية نمو B2B وتحسين محركات البحث التقني",
      clientIndustry: "تكنولوجيا B2B والخدمات المهنية",
      serviceCategory: "التسويق الرقمي وتطوير العلامة التجارية",
      summary: "استراتيجية شاملة لتوليد حركة مرور عضوية عالية النية وخط أنابيب عملاء B2B مؤهل.",
      challenge: "محدودية الظهور العضوي وارتفاع تكلفة الاستحواذ وتفاوت جودة العملاء المحتملين.",
      objective: "بناء خط أنابيب قابل للقياس عبر تحسين محركات البحث التقني واستراتيجية المحتوى.",
      approach: "تدقيق تقني وخرائط كلمات مفتاحية وتصميم قمع تحويل وتتبع متعدد القنوات.",
      solution: "محرك نمو متكامل يعزز الظهور العضوي وتدفق العملاء المؤهلين.",
    },
  },
  de: {
    "enterprise-cloud-transformation": {
      title: "Enterprise-Cloud-Migration & Architektur-Blueprint",
      clientIndustry: "Finanztechnologie & Logistik",
      serviceCategory: "IT-Strategie & Implementierung",
      summary: "Architektur-Blueprint für Cloud-Migration, containerisierte Microservices und Infrastruktur-Governance.",
      challenge: "Fragmentierte Legacy-Systeme, hohe Wartungskosten und unkoordinierte Deployment-Prozesse.",
      objective: "Entwurf eines robusten Multi-Cloud-Frameworks mit automatisiertem Failover und FinOps-Governance.",
      approach: "4-wöchige Architektur-Analyse, Kubernetes-Zielarchitektur auf AWS und phasenweise Migration.",
      solution: "Modulare Microservices-Architektur mit automatisierten CI/CD-Pipelines und Multi-Region-Backup.",
    },
    "saas-portal-engineering": {
      title: "High-Performance-Webplattform & Portal-Engineering-Blueprint",
      clientIndustry: "Enterprise-SaaS & Digital Commerce",
      serviceCategory: "Web- & App-Entwicklung",
      summary: "Engineering-Blueprint für moderne Webplattformen, sichere Kundenportale und skalierbare APIs.",
      challenge: "Langsame Ladezeiten, inkonsistente Mobile-UX und komplexe Workflows mit Conversion-Verlusten.",
      objective: "Aufbau einer schnellen, hochverfügbaren Plattform mit konsistenter Multi-Device-UX.",
      approach: "Next.js-Frontend, modulare API-Schicht, automatisierte Tests und Cloud-Native-Deployment.",
      solution: "Skalierbare Webplattform mit Sicherheitskontrollen und Echtzeit-Analysen.",
    },
    "b2b-demand-generation": {
      title: "Full-Funnel-B2B-Wachstums- & technisches SEO-Blueprint",
      clientIndustry: "B2B-Technologie & Professional Services",
      serviceCategory: "Digital Marketing & Markenentwicklung",
      summary: "Full-Funnel-Strategie für organischen Traffic mit hoher Kaufabsicht und qualifizierte B2B-Pipelines.",
      challenge: "Geringe organische Sichtbarkeit, hohe Akquisitionskosten und schwankende Lead-Qualität.",
      objective: "Messbarer Pipeline-Aufbau durch technisches SEO, Content-Strategie und Kampagnenoptimierung.",
      approach: "Technisches Audit, Keyword-Mapping, Funnel-Design und Multi-Channel-Attribution.",
      solution: "Integrierte Wachstumsmaschine für nachhaltige Sichtbarkeit und qualifizierte Leads.",
    },
  },
  fr: {
    "enterprise-cloud-transformation": {
      title: "Blueprint de migration cloud et d'architecture entreprise",
      clientIndustry: "Technologie financière et logistique",
      serviceCategory: "Stratégie et mise en œuvre IT",
      summary: "Blueprint d'ingénierie illustrant la migration cloud, les microservices conteneurisés et la gouvernance.",
      challenge: "Architecture legacy fragmentée, coûts de maintenance élevés et déploiements non alignés.",
      objective: "Concevoir un cadre multi-cloud résilient avec basculement automatique et gouvernance des coûts.",
      approach: "Audit architectural de 4 semaines, topologie Kubernetes sur AWS et migration progressive.",
      solution: "Architecture microservices modulaire avec pipelines CI/CD automatisés et sauvegarde multi-régions.",
    },
    "saas-portal-engineering": {
      title: "Blueprint de plateforme web et portail haute performance",
      clientIndustry: "SaaS entreprise et commerce numérique",
      serviceCategory: "Développement Web et App",
      summary: "Blueprint d'ingénierie pour plateformes web modernes, portails clients sécurisés et API évolutives.",
      challenge: "Chargement lent, expérience mobile incohérente et parcours complexes réduisant la conversion.",
      objective: "Construire une plateforme rapide, hautement disponible et fluide sur tous les appareils.",
      approach: "Frontend Next.js, couche API modulaire, tests automatisés et déploiement cloud-native.",
      solution: "Plateforme web évolutive intégrant sécurité avancée et analytique temps réel.",
    },
    "b2b-demand-generation": {
      title: "Blueprint de croissance B2B et SEO technique full-funnel",
      clientIndustry: "Technologie B2B et services professionnels",
      serviceCategory: "Marketing digital et développement de marque",
      summary: "Stratégie full-funnel pour générer un trafic organique qualifié et développer le pipeline B2B.",
      challenge: "Visibilité organique limitée, coûts d'acquisition élevés et qualité de leads inégale.",
      objective: "Développer un pipeline mesurable grâce au SEO technique et au marketing de contenu.",
      approach: "Audit technique, cartographie des mots-clés, tunnel de conversion et attribution multi-canal.",
      solution: "Moteur de croissance intégré pour une acquisition organique durable.",
    },
  },
  es: {
    "enterprise-cloud-transformation": {
      title: "Blueprint de migración cloud y arquitectura empresarial",
      clientIndustry: "Tecnología financiera y logística",
      serviceCategory: "Estrategia e implementación TI",
      summary: "Blueprint de ingeniería sobre patrones de migración cloud, microservicios en contenedores y gobernanza.",
      challenge: "Arquitectura heredada fragmentada, altos costos de mantenimiento y despliegues desalineados.",
      objective: "Diseñar un marco multi-cloud resiliente con conmutación automática y control de costos.",
      approach: "Descubrimiento arquitectónico de 4 semanas, topología Kubernetes en AWS y migración por fases.",
      solution: "Arquitectura de microservicios modular con pipelines CI/CD automatizados y respaldo multirregión.",
    },
    "saas-portal-engineering": {
      title: "Blueprint de plataforma web y portal de alto rendimiento",
      clientIndustry: "SaaS empresarial y comercio digital",
      serviceCategory: "Desarrollo Web y Apps",
      summary: "Blueprint de ingeniería para plataformas web modernas, portales seguros y API escalables.",
      challenge: "Carga lenta, experiencia móvil inconsistente y flujos complejos que reducen conversiones.",
      objective: "Construir una plataforma rápida, de alta disponibilidad y fluida en múltiples dispositivos.",
      approach: "Frontend Next.js, capa API modular, pruebas automatizadas y despliegue cloud-native.",
      solution: "Plataforma web escalable con controles de seguridad y analítica en tiempo real.",
    },
    "b2b-demand-generation": {
      title: "Blueprint de crecimiento B2B y SEO técnico full-funnel",
      clientIndustry: "Tecnología B2B y servicios profesionales",
      serviceCategory: "Marketing digital y desarrollo de marca",
      summary: "Estrategia integral para generar tráfico orgánico de alta intención y pipeline B2B calificado.",
      challenge: "Visibilidad orgánica limitada, altos costos de adquisición y calidad variable de leads.",
      objective: "Construir un pipeline medible con SEO técnico, estrategia de contenido y optimización.",
      approach: "Auditoría técnica, mapeo de palabras clave, embudo de conversión y atribución multicanal.",
      solution: "Motor de crecimiento integrado para visibilidad orgánica y leads calificados sostenibles.",
    },
  },
};

export function getLocalizedCaseStudies(locale: string): CaseStudy[] {
  if (locale === "en") return caseStudiesData;
  const map = CASE_STUDY_TRANSLATIONS[locale as Exclude<SupportedLocale, "en">];
  if (!map) return caseStudiesData;
  return caseStudiesData.map((item) => {
    const override = map[item.slug];
    return override ? { ...item, ...override } : item;
  });
}

export function getLocalizedCaseStudyBySlug(locale: string, slug: string): CaseStudy | undefined {
  return getLocalizedCaseStudies(locale).find((item) => item.slug === slug);
}
