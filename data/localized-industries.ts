import type { SupportedLocale } from "@/lib/i18n/config";
import { industriesData, type IndustrySolution } from "./industries";

type IndustryLocaleOverride = {
  name: string;
  description: string;
  aravApproach: string;
  expectedOutcome: string;
  ctaText: string;
};

const INDUSTRY_TRANSLATIONS: Partial<
  Record<Exclude<SupportedLocale, "en">, Record<string, IndustryLocaleOverride>>
> = {
  hi: {
    "fintech-financial-services": {
      name: "FinTech और वित्तीय सेवाएं",
      description:
        "DPDP भारत और UAE सेंट्रल बैंक दिशानिर्देशों के अनुरूप सुरक्षित डिजिटल बैंकिंग पोर्टल, स्वचालित अनुपालन वर्कफ़्लो और उच्च-समवर्ती लेनदेन आर्किटेक्चर।",
      aravApproach:
        "हम अंतर्निहित ऑडिट लॉगिंग, हाई-थ्रूपुट API और स्वचालित गवर्नेंस फ्रेमवर्क के साथ ज़ीरो-ट्रस्ट वित्तीय आर्किटेक्चर डिज़ाइन करते हैं।",
      expectedOutcome:
        "SOC-2 तत्परता प्राप्त करें, ऑनबोर्डिंग ड्रॉप-ऑफ़ दरें घटाएं और पीक लोड पर 99.99% सिस्टम उपलब्धता बनाए रखें।",
      ctaText: "FinTech आर्किटेक्चर पर चर्चा करें",
    },
    "b2b-saas-enterprise-tech": {
      name: "B2B SaaS और एंटरप्राइज़ टेक",
      description:
        "आधुनिक एप्लिकेशन आधुनिकीकरण, मल्टी-टेनेंट क्लाउड इंजीनियरिंग, तकनीकी SEO क्लस्टर और उच्च-इरादे वाले B2B ग्राहक अधिग्रहण पाइपलाइन।",
      aravApproach:
        "हम उत्पाद गति बढ़ाने के लिए तकनीकी AEO/SEO रणनीतियों और ऑन-डिमांड इंजीनियरिंग स्क्वैड्स के साथ उच्च-प्रदर्शन वेब प्लेटफॉर्म बनाते हैं।",
      expectedOutcome:
        "पेज लोड समय को 1 सेकंड से कम करें, योग्य ऑर्गेनिक लीड बढ़ाएं और ऑन-डिमांड स्प्रिंट क्षमता बढ़ाएं।",
      ctaText: "SaaS स्केलिंग देखें",
    },
    "healthcare-healthtech": {
      name: "हेल्थकेयर और हेल्थटेक",
      description:
        "रोगी डेटा गोपनीयता गवर्नेंस, टेलीहेल्थ पोर्टल, क्लिनिकल वर्कफ़्लो ऑटोमेशन और क्षेत्रीय स्वास्थ्य डेटा सुरक्षा अनुपालन।",
      aravApproach:
        "हम शून्य डेटा लीकेज और सहज EHR एकीकरण के साथ HIPAA/DPDP-अनुपालक डेटा पाइपलाइन और रोगी-केंद्रित पोर्टल तैयार करते हैं।",
      expectedOutcome:
        "100% डेटा गोपनीयता अनुपालन सुनिश्चित करें, रोगी बुकिंग यात्रा सरल बनाएं और क्लाउड होस्टिंग खर्च कम करें।",
      ctaText: "हेल्थटेक गवर्नेंस की समीक्षा करें",
    },
    "professional-services-consulting": {
      name: "प्रोफेशनल सर्विसेज और परामर्श",
      description:
        "कानूनी, लेखा और सलाहकार फर्मों के लिए उच्च-प्राधिकरण ब्रांड पोज़िशनिंग, क्लाइंट पोर्टल, तकनीकी सर्च ऑप्टिमाइज़ेशन और स्वचालित लीड कैप्चर सिस्टम।",
      aravApproach:
        "हम प्रभावशाली डिजिटल ब्रांड अनुभव, तकनीकी SEO कंटेंट आर्किटेक्चर और स्वचालित क्लाइंट इनटेक पोर्टल बनाते हैं।",
      expectedOutcome:
        "बाजार प्राधिकरण स्थापित करें, इनबाउंड परामर्श पूछताछ बढ़ाएं और क्लाइंट इनटेक कार्यों को स्वचालित करें।",
      ctaText: "ब्रांड प्राधिकरण बढ़ाएं",
    },
    "ecommerce-retail": {
      name: "रिटेल और ई-कॉमर्स",
      description:
        "हेडलेस स्टोरफ्रंट, तेज़ लोड होने वाले उत्पाद पृष्ठ, ओमनीचैनल परफॉरमेंस मार्केटिंग और स्वचालित इन्वेंट्री सिंक आर्किटेक्चर।",
      aravApproach:
        "हम मोनोलिथिक स्टोरफ्रंट को Core Web Vitals के लिए अनुकूलित हेडलेस Next.js प्लेटफॉर्म से बदलते हैं और परफॉरमेंस मार्केटिंग फ़नल तैनात करते हैं।",
      expectedOutcome:
        "सब-800ms पेज लोड स्पीड, उच्च मोबाइल कन्वर्ज़न दरें और एकीकृत क्रॉस-चैनल एनालिटिक्स।",
      ctaText: "ई-कॉमर्स कन्वर्ज़न बढ़ाएं",
    },
    "education-edtech": {
      name: "शिक्षा और एडटेक प्लेटफॉर्म",
      description:
        "स्केलेबल लर्निंग मैनेजमेंट पोर्टल, इंटरैक्टिव कोर्स डिलीवरी, ऑर्गेनिक सर्च अथॉरिटी हब और संस्थागत स्टाफ प्रशिक्षण।",
      aravApproach:
        "हम लचीले लर्निंग मैनेजमेंट इंटरफ़ेस बनाते हैं, मीडिया डिलीवरी CDN को ऑप्टिमाइज़ करते हैं और टॉपिकल अथॉरिटी SEO हब लागू करते हैं।",
      expectedOutcome:
        "सुगम मल्टी-डिवाइस लर्निंग अनुभव, कम मीडिया डिलीवरी लागत और निरंतर ऑर्गेनिक ट्रैफ़िक वृद्धि।",
      ctaText: "एडटेक प्लेटफॉर्म देखें",
    },
    "manufacturing-industrial-tech": {
      name: "विनिर्माण और औद्योगिक तकनीक",
      description:
        "औद्योगिक उद्यमों के लिए ऑपरेशनल डैशबोर्ड, IoT टेलीमेट्री इंटरफ़ेस, IT/OT सुरक्षा अनुपालन और क्लाउड माइग्रेशन रोडमैप।",
      aravApproach:
        "हम औद्योगिक संचालन को सुरक्षित रूप से आधुनिक बनाने के लिए रियल-टाइम मॉनिटरिंग पोर्टल बनाते हैं और IT/OT गवर्नेंस ऑडिट करते हैं।",
      expectedOutcome:
        "एकीकृत ऑपरेशनल डैशबोर्ड, उपकरण डाउनटाइम जोखिम में कमी और आधुनिक IT गवर्नेंस।",
      ctaText: "औद्योगिक तकनीक आधुनिक बनाएं",
    },
    "realestate-proptech": {
      name: "रियल एस्टेट और प्रॉपटेक",
      description:
        "हाई-परफॉरमेंस प्रॉपर्टी पोर्टल, इंटरैक्टिव वर्चुअल टूर एकीकरण, लीड क्वालिफिकेशन फ़नल और CRM ऑटोमेशन।",
      aravApproach:
        "हम हाई-परफॉरमेंस सर्च प्लेटफॉर्म बनाते हैं, तकनीकी SEO रणनीति लागू करते हैं और स्वचालित चैटबॉट लीड क्वालिफिकेशन जोड़ते हैं।",
      expectedOutcome:
        "तत्काल प्रॉपर्टी फ़िल्टर परिणाम, अधिक योग्य लीड वॉल्यूम और मज़बूत लोकल सर्च रैंकिंग।",
      ctaText: "प्रॉपटेक प्लेटफॉर्म बनाएं",
    },
    "logistics-supply-chain": {
      name: "लॉजिस्टिक्स और सप्लाई चेन",
      description:
        "रियल-टाइम शिपमेंट ट्रैकिंग डैशबोर्ड, पार्टनर डिस्पैच पोर्टल, क्लाउड लागत अनुकूलन और लीगेसी फ़्लीट सिस्टम आधुनिकीकरण।",
      aravApproach:
        "हम लीगेसी ट्रैकिंग बैकएंड को आधुनिक बनाते हैं, सहज वेब इंटरफ़ेस तैयार करते हैं और क्लाउड संसाधन उपयोग को ऑप्टिमाइज़ करते हैं।",
      expectedOutcome:
        "रियल-टाइम ट्रैकिंग सटीकता, क्लाउड होस्टिंग बिलों में 30%+ कमी और स्वचालित डिस्पैच वर्कफ़्लो।",
      ctaText: "सप्लाई चेन ऑप्टिमाइज़ करें",
    },
    "startups-scaleups": {
      name: "स्टार्टअप और हाई-ग्रोथ स्केल-अप",
      description:
        "तेज़ MVP विकास, तकनीकी आर्किटेक्चर सत्यापन, फ़्रैक्शनल CTO मार्गदर्शन और त्वरित इंजीनियरिंग टैलेंट ऑग्मेंटेशन।",
      aravApproach:
        "हम दिनों में तैयार बैटल-टेस्टेड Next.js बॉयलरप्लेट, रणनीतिक फ़्रैक्शनल टेक लीडरशिप और समर्पित इंजीनियरिंग पॉड्स प्रदान करते हैं।",
      expectedOutcome:
        "स्केलेबल क्लीन आर्किटेक्चर और शून्य प्रारंभिक टेक डेट के साथ बाजार के लिए तैयार वेब प्लेटफॉर्म 2x तेज़ लॉन्च करें।",
      ctaText: "स्टार्टअप MVP तेज़ करें",
    },
  },
  ar: {
    "fintech-financial-services": {
      name: "التكنولوجيا المالية والخدمات المالية",
      description:
        "بوابات مصرفية رقمية آمنة، وسير عمل امتثال مؤتمت، وبنية معاملات عالية التزامن متوافقة مع DPDP الهند وإرشادات مصرف الإمارات المركزي.",
      aravApproach:
        "نصمم بنية مالية قائمة على الثقة الصفرية مع سجلات تدقيق مدمجة وواجهات برمجة عالية الأداء وأطر حوكمة مؤتمتة.",
      expectedOutcome:
        "تحقيق جاهزية SOC-2 وتقليل معدلات التخلي أثناء التسجيل والحفاظ على توفر النظام بنسبة 99.99% تحت الضغط العالي.",
      ctaText: "ناقش بنية التكنولوجيا المالية",
    },
    "b2b-saas-enterprise-tech": {
      name: "SaaS B2B وتقنية المؤسسات",
      description:
        "تحديث التطبيقات الحديثة، وهندسة السحابة متعددة المستأجرين، ومجموعات SEO التقنية، وقنوات اكتساب عملاء B2B.",
      aravApproach:
        "نبني منصات ويب عالية الأداء مقترنة باستراتيجيات AEO/SEO تقنية وفرق هندسية عند الطلب لتسريع إطلاق المنتجات.",
      expectedOutcome:
        "خفض زمن تحميل الصفحة إلى أقل من ثانية وزيادة العملاء المحتملين العضويين وتوسيع الطاقة الهندسية عند الحاجة.",
      ctaText: "استكشف توسع SaaS",
    },
    "healthcare-healthtech": {
      name: "الرعاية الصحية وتكنولوجيا الصحة",
      description:
        "حوكمة خصوصية بيانات المرضى، وبوابات الطب عن بُعد، وأتمتة سير العمل السريري والامتثال الإقليمي لحماية البيانات الصحية.",
      aravApproach:
        "نهندس خطوط بيانات متوافقة مع HIPAA/DPDP وبوابات تركز على المريض مع تكامل سلس للسجلات الصحية الإلكترونية.",
      expectedOutcome:
        "ضمان امتثال كامل لخصوصية البيانات وتبسيط حجز المرضى وخفض تكاليف الاستضافة السحابية.",
      ctaText: "راجع حوكمة التقنية الصحية",
    },
    "professional-services-consulting": {
      name: "الخدمات المهنية والاستشارات",
      description:
        "تموضع علامة تجارية رفيعة المستوى، وبوابات عملاء، وتحسين بحث تقني، وأنظمة مؤتمتة لجذب العملاء لشركات الاستشارات والمحاماة.",
      aravApproach:
        "نصمم تجارب رقمية موثوقة وبنية محتوى SEO تقنية وبوابات مؤتمتة لاستقبال العملاء.",
      expectedOutcome:
        "ترسيخ الريادة في السوق وزيادة استفسارات الاستشارة وأتمتة مهام استقبال العملاء.",
      ctaText: "عزّز مكانة علامتك",
    },
    "ecommerce-retail": {
      name: "التجزئة والتجارة الإلكترونية",
      description:
        "متاجر Headless سريعة التحميل، وتسويق أداء متعدد القنوات، وبنيات مزامنة مخزون مؤتمتة.",
      aravApproach:
        "نستبدل المتاجر التقليدية بمنصات Next.js Headless محسّنة لمؤشرات Core Web Vitals مع قنوات تسويق أداء.",
      expectedOutcome:
        "سرعات تحميل أقل من 800 مللي ثانية ومعدلات تحويل أعلى على الجوال وتحليلات موحدة عبر القنوات.",
      ctaText: "ارفع تحويلات التجارة الإلكترونية",
    },
    "education-edtech": {
      name: "التعليم ومنصات EdTech",
      description:
        "بوابات إدارة تعلم قابلة للتوسع، وتقديم دورات تفاعلية، ومراكز سلطة بحث عضوية وتدريب الكوادر المؤسسية.",
      aravApproach:
        "نبني واجهات إدارة تعلم مرنة ونحسّن شبكات CDN للوسائط وننفذ مراكز محتوى SEO متخصصة.",
      expectedOutcome:
        "تجارب تعلم سلسة عبر الأجهزة وخفض تكاليف بث الوسائط ونمو مستدام في الزيارات العضوية.",
      ctaText: "استكشف منصات التعليم",
    },
    "manufacturing-industrial-tech": {
      name: "التصنيع والتقنية الصناعية",
      description:
        "لوحات تشغيلية، وواجهات قياس IoT، وامتثال أمن IT/OT، وخطط انتقال سحابي للمؤسسات الصناعية.",
      aravApproach:
        "نبني بوابات مراقبة تشغيلية فورية ونجري تدقيقات حوكمة IT/OT لتحديث العمليات الصناعية بأمان.",
      expectedOutcome:
        "لوحات عمليات موحدة وتقليل مخاطر توقف المعدات وتحديث حوكمة تقنية المعلومات.",
      ctaText: "حدّث التقنية الصناعية",
    },
    "realestate-proptech": {
      name: "العقارات وتكنولوجيا العقار",
      description:
        "بوابات عقارية عالية الأداء، وتكامل الجولات الافتراضية، وقنوات تأهيل العملاء المحتملين وأتمتة CRM.",
      aravApproach:
        "نبني منصات بحث عالية الأداء مع استراتيجيات SEO تقنية وتأهيل عملاء آلي عبر المساعد الذكي.",
      expectedOutcome:
        "نتائج تصفية فورية للعقارات وحجم أكبر من العملاء المؤهلين وتصدر نتائج البحث المحلية.",
      ctaText: "ابنِ منصة PropTech",
    },
    "logistics-supply-chain": {
      name: "اللوجستيات وسلاسل الإمداد",
      description:
        "لوحات تتبع الشحنات لحظياً، وبوابات إرسال للشركاء، وتحسين تكاليف السحابة وتحديث أنظمة الأسطول القديمة.",
      aravApproach:
        "نحدّث البنية الخلفية للتتبع ونبني واجهات ويب بديهية ونحسّن استهلاك الموارد السحابية.",
      expectedOutcome:
        "دقة تتبع فورية وخفض فواتير السحابة بأكثر من 30% وأتمتة سير عمل الإرسال.",
      ctaText: "حسّن سلسلة الإمداد",
    },
    "startups-scaleups": {
      name: "الشركات الناشئة والشركات سريعة النمو",
      description:
        "تطوير MVP سريع، والتحقق من البنية التقنية، وتوجيه CTO جزئي وتوفير فرق هندسية بسرعة.",
      aravApproach:
        "نوفر قوالب Next.js مجربة وقيادة تقنية استراتيجية وفرق هندسية مخصصة جاهزة خلال أيام.",
      expectedOutcome:
        "إطلاق منصات جاهزة للسوق بسرعة مضاعفة وبنية نظيفة قابلة للتوسع دون ديون تقنية مبكرة.",
      ctaText: "سرّع إطلاق MVP",
    },
  },
  de: {
    "fintech-financial-services": {
      name: "FinTech & Finanzdienstleistungen",
      description:
        "Sichere digitale Banking-Portale, automatisierte Compliance-Workflows und hochverfügbare Transaktionsarchitekturen.",
      aravApproach:
        "Wir entwerfen Zero-Trust-Finanzarchitekturen mit integriertem Audit-Logging, schnellen APIs und automatisierter Governance.",
      expectedOutcome:
        "SOC-2-Bereitschaft erreichen, Onboarding-Abbrüche senken und 99,99 % Verfügbarkeit unter Spitzenlast halten.",
      ctaText: "FinTech-Architektur besprechen",
    },
    "b2b-saas-enterprise-tech": {
      name: "B2B-SaaS & Enterprise Tech",
      description:
        "Anwendungsmodernisierung, mandantenfähige Cloud-Architektur, technische SEO-Cluster und B2B-Akquisepipelines.",
      aravApproach:
        "Wir entwickeln performante Webplattformen kombiniert mit technischer AEO/SEO-Strategie und On-Demand-Entwicklerteams.",
      expectedOutcome:
        "Ladezeiten unter 1 Sekunde, mehr qualifizierte organische Leads und skalierbare Sprint-Kapazität.",
      ctaText: "SaaS-Skalierung entdecken",
    },
    "healthcare-healthtech": {
      name: "Gesundheitswesen & HealthTech",
      description:
        "Datenschutz-Governance für Patientendaten, Telemedizin-Portale und klinische Workflow-Automatisierung.",
      aravApproach:
        "Wir entwickeln HIPAA/DPDP-konforme Datenpipelines und patientenzentrierte Portale mit reibungsloser EHR-Integration.",
      expectedOutcome:
        "100 % Datenschutz-Compliance, optimierte Terminbuchungen und geringere Cloud-Betriebskosten.",
      ctaText: "HealthTech-Governance prüfen",
    },
    "professional-services-consulting": {
      name: "Professional Services & Beratung",
      description:
        "Starke Markenpositionierung, Kundenportale, technische Suchmaschinenoptimierung und automatisierte Lead-Erfassung.",
      aravApproach:
        "Wir gestalten vertrauensbildende digitale Markenauftritte, technische SEO-Architektur und automatisierte Onboarding-Portale.",
      expectedOutcome:
        "Höhere Marktautorität, mehr qualifizierte Beratungsanfragen und automatisierte Mandantenaufnahme.",
      ctaText: "Markenautorität stärken",
    },
    "ecommerce-retail": {
      name: "Einzelhandel & E-Commerce",
      description:
        "Headless-Storefronts, schnelle Produktseiten, Omnichannel-Performance-Marketing und automatisierte Bestandssynchronisation.",
      aravApproach:
        "Wir ersetzen monolithische Shops durch Core-Web-Vitals-optimierte Headless-Next.js-Plattformen.",
      expectedOutcome:
        "Ladezeiten unter 800 ms, höhere mobile Konversionsraten und einheitliche Kanal-Analysen.",
      ctaText: "E-Commerce-Conversion steigern",
    },
    "education-edtech": {
      name: "Bildung & EdTech-Plattformen",
      description:
        "Skalierbare Lernplattformen, interaktive Kurse, organische SEO-Hubs und Weiterbildung für Teams.",
      aravApproach:
        "Wir bauen belastbare LMS-Oberflächen, optimieren Medien-CDNs und setzen thematische SEO-Hubs um.",
      expectedOutcome:
        "Reibungsloses Lernen auf allen Geräten, geringere Streaming-Kosten und nachhaltiges organisches Wachstum.",
      ctaText: "EdTech-Plattformen entdecken",
    },
    "manufacturing-industrial-tech": {
      name: "Fertigung & Industrietechnik",
      description:
        "Betriebs-Dashboards, IoT-Telemetrie, IT/OT-Sicherheitscompliance und Cloud-Migrations-Roadmaps.",
      aravApproach:
        "Wir entwickeln Echtzeit-Monitoring-Portale und führen fundierte IT/OT-Governance-Audits durch.",
      expectedOutcome:
        "Einheitliche Dashboards, geringere Ausfallrisiken und modernisierte IT-Governance.",
      ctaText: "Industrietechnik modernisieren",
    },
    "realestate-proptech": {
      name: "Immobilien & PropTech",
      description:
        "Schnelle Immobilienportale, virtuelle Besichtigungen, Lead-Qualifizierung und CRM-Automatisierung.",
      aravApproach:
        "Wir bauen performante Suchplattformen mit technischem SEO und automatisierter Chatbot-Qualifizierung.",
      expectedOutcome:
        "Sofortige Filterergebnisse, mehr qualifizierte Leads und starke lokale Suchrankings.",
      ctaText: "PropTech-Plattform bauen",
    },
    "logistics-supply-chain": {
      name: "Logistik & Lieferkette",
      description:
        "Echtzeit-Sendungsverfolgung, Dispositionsportale, Cloud-Kostenoptimierung und Flotten-Modernisierung.",
      aravApproach:
        "Wir modernisieren Tracking-Backends, entwickeln intuitive Weboberflächen und senken Cloud-Verbrauch.",
      expectedOutcome:
        "Echtzeit-Genauigkeit, über 30 % geringere Cloud-Kosten und automatisierte Disposition.",
      ctaText: "Lieferkette optimieren",
    },
    "startups-scaleups": {
      name: "Startups & Scale-ups",
      description:
        "Schnelle MVP-Entwicklung, Architektur-Validierung, Fractional-CTO-Beratung und Engineering-Unterstützung.",
      aravApproach:
        "Wir liefern erprobte Next.js-Grundlagen, strategische Tech-Führung und sofort einsatzbereite Entwickler-Pods.",
      expectedOutcome:
        "2× schnellerer Marktstart mit sauberer, skalierbarer Architektur ohne frühe technische Schulden.",
      ctaText: "Startup-MVP beschleunigen",
    },
  },
  fr: {
    "fintech-financial-services": {
      name: "FinTech et services financiers",
      description:
        "Portails bancaires sécurisés, flux de conformité automatisés et architectures transactionnelles haute disponibilité.",
      aravApproach:
        "Nous concevons des architectures zero-trust avec journalisation d'audit, API performantes et gouvernance automatisée.",
      expectedOutcome:
        "Préparation SOC-2, baisse des abandons d'onboarding et disponibilité de 99,99 % en charge de pointe.",
      ctaText: "Discuter de l'architecture FinTech",
    },
    "b2b-saas-enterprise-tech": {
      name: "SaaS B2B et tech entreprise",
      description:
        "Modernisation applicative, cloud multi-tenant, clusters SEO techniques et acquisition B2B.",
      aravApproach:
        "Nous bâtissons des plateformes performantes alliées à une stratégie AEO/SEO technique et des équipes dédiées.",
      expectedOutcome:
        "Temps de chargement sous la seconde, hausse des leads organiques et vélocité produit accrue.",
      ctaText: "Explorer la mise à l'échelle SaaS",
    },
    "healthcare-healthtech": {
      name: "Santé et HealthTech",
      description:
        "Gouvernance de confidentialité des données patients, portails de télémédecine et automatisation clinique.",
      aravApproach:
        "Nous concevons des pipelines conformes HIPAA/DPDP et des portails patients intégrés aux dossiers EHR.",
      expectedOutcome:
        "Conformité totale des données, parcours patient fluidifié et coûts cloud maîtrisés.",
      ctaText: "Analyser la gouvernance HealthTech",
    },
    "professional-services-consulting": {
      name: "Services professionnels et conseil",
      description:
        "Positionnement de marque, portails clients, SEO technique et capture de leads automatisée.",
      aravApproach:
        "Nous créons des expériences digitales crédibles, une architecture SEO technique et des portails d'accueil automatisés.",
      expectedOutcome:
        "Autorité renforcée, hausse des demandes de conseil et intégration client automatisée.",
      ctaText: "Renforcer l'autorité de marque",
    },
    "ecommerce-retail": {
      name: "Commerce de détail et e-commerce",
      description:
        "Boutiques headless rapides, marketing omnicanal à la performance et synchronisation des stocks.",
      aravApproach:
        "Nous remplaçons les boutiques monolithiques par des plateformes Next.js headless optimisées Core Web Vitals.",
      expectedOutcome:
        "Chargements sous 800 ms, conversion mobile accrue et analytics unifiés.",
      ctaText: "Booster la conversion e-commerce",
    },
    "education-edtech": {
      name: "Éducation et plateformes EdTech",
      description:
        "Portails LMS évolutifs, cours interactifs, hubs SEO organiques et formation des équipes.",
      aravApproach:
        "Nous créons des interfaces LMS résilientes, optimisons les CDN vidéo et déployons des hubs SEO.",
      expectedOutcome:
        "Apprentissage fluide sur tous les écrans, coûts médias réduits et croissance organique durable.",
      ctaText: "Explorer les plateformes EdTech",
    },
    "manufacturing-industrial-tech": {
      name: "Industrie et tech industrielle",
      description:
        "Tableaux de bord opérationnels, télémétrie IoT, sécurité IT/OT et migration cloud industrielle.",
      aravApproach:
        "Nous développons des portails de suivi en temps réel et réalisons des audits de gouvernance IT/OT.",
      expectedOutcome:
        "Visibilité unifiée, risques d'arrêt réduits et gouvernance IT modernisée.",
      ctaText: "Moderniser la tech industrielle",
    },
    "realestate-proptech": {
      name: "Immobilier et PropTech",
      description:
        "Portails immobiliers performants, visites virtuelles, qualification de leads et automatisation CRM.",
      aravApproach:
        "Nous bâtissons des plateformes de recherche rapides avec SEO technique et qualification automatisée.",
      expectedOutcome:
        "Filtres instantanés, leads mieux qualifiés et visibilité locale renforcée.",
      ctaText: "Construire une plateforme PropTech",
    },
    "logistics-supply-chain": {
      name: "Logistique et chaîne d'approvisionnement",
      description:
        "Suivi d'expéditions en temps réel, portails dispatch, optimisation cloud et modernisation de flotte.",
      aravApproach:
        "Nous modernisons les backends de suivi et optimisons la consommation des ressources cloud.",
      expectedOutcome:
        "Suivi précis en temps réel, baisse de plus de 30 % des coûts cloud et dispatch automatisé.",
      ctaText: "Optimiser la supply chain",
    },
    "startups-scaleups": {
      name: "Startups et scale-ups en forte croissance",
      description:
        "Développement MVP rapide, validation d'architecture, direction CTO fractionnelle et renfort technique.",
      aravApproach:
        "Nous apportons des fondations Next.js éprouvées, un leadership technique et des pods prêts rapidement.",
      expectedOutcome:
        "Lancement 2× plus rapide avec une architecture évolutive et sans dette technique précoce.",
      ctaText: "Accélérer votre MVP",
    },
  },
  es: {
    "fintech-financial-services": {
      name: "FinTech y servicios financieros",
      description:
        "Portales bancarios seguros, flujos de cumplimiento automatizados y arquitecturas transaccionales de alta concurrencia.",
      aravApproach:
        "Diseñamos arquitecturas zero-trust con auditoría integrada, APIs de alto rendimiento y gobernanza automatizada.",
      expectedOutcome:
        "Preparación SOC-2, menor abandono en onboarding y 99,99 % de disponibilidad bajo picos de carga.",
      ctaText: "Hablar sobre arquitectura FinTech",
    },
    "b2b-saas-enterprise-tech": {
      name: "SaaS B2B y tecnología empresarial",
      description:
        "Modernización de aplicaciones, nube multi-tenant, clústeres de SEO técnico y pipelines B2B.",
      aravApproach:
        "Construimos plataformas web de alto rendimiento junto con estrategias AEO/SEO técnicas y equipos bajo demanda.",
      expectedOutcome:
        "Cargas menores a 1 segundo, más leads orgánicos cualificados y capacidad de sprint escalable.",
      ctaText: "Explorar escalado SaaS",
    },
    "healthcare-healthtech": {
      name: "Salud y HealthTech",
      description:
        "Gobernanza de privacidad de datos de pacientes, portales de telemedicina y automatización clínica.",
      aravApproach:
        "Creamos pipelines conformes con HIPAA/DPDP y portales centrados en el paciente con integración EHR.",
      expectedOutcome:
        "Cumplimiento total de privacidad, reservas simplificadas y menores costes cloud.",
      ctaText: "Revisar gobernanza HealthTech",
    },
    "professional-services-consulting": {
      name: "Servicios profesionales y consultoría",
      description:
        "Posicionamiento de marca, portales de clientes, SEO técnico y captación automatizada de leads.",
      aravApproach:
        "Diseñamos experiencias digitales de autoridad, arquitectura SEO técnica y portales automatizados.",
      expectedOutcome:
        "Mayor autoridad de mercado, más consultas entrantes y procesos automatizados.",
      ctaText: "Elevar autoridad de marca",
    },
    "ecommerce-retail": {
      name: "Retail y e-commerce",
      description:
        "Tiendas headless rápidas, marketing omnicanal de rendimiento y sincronización automatizada de inventario.",
      aravApproach:
        "Reemplazamos tiendas monolíticas por plataformas Next.js headless optimizadas para Core Web Vitals.",
      expectedOutcome:
        "Tiempos menores a 800 ms, mayor conversión móvil y analítica unificada.",
      ctaText: "Impulsar conversión e-commerce",
    },
    "education-edtech": {
      name: "Educación y plataformas EdTech",
      description:
        "Portales LMS escalables, cursos interactivos, hubs de SEO orgánico y formación de equipos.",
      aravApproach:
        "Construimos interfaces LMS resilientes, optimizamos CDNs multimedia y ejecutamos hubs SEO.",
      expectedOutcome:
        "Aprendizaje fluido en cualquier dispositivo, menores costes de entrega y tráfico orgánico sostenido.",
      ctaText: "Explorar plataformas EdTech",
    },
    "manufacturing-industrial-tech": {
      name: "Manufactura y tecnología industrial",
      description:
        "Paneles operativos, telemetría IoT, cumplimiento de seguridad IT/OT y hojas de ruta cloud.",
      aravApproach:
        "Desarrollamos portales de monitoreo en tiempo real y auditorías de gobernanza IT/OT.",
      expectedOutcome:
        "Paneles unificados, menor riesgo de paradas y gobernanza IT modernizada.",
      ctaText: "Modernizar tecnología industrial",
    },
    "realestate-proptech": {
      name: "Bienes raíces y PropTech",
      description:
        "Portales inmobiliarios rápidos, recorridos virtuales, cualificación de leads y automatización CRM.",
      aravApproach:
        "Construimos plataformas de búsqueda veloces con SEO técnico y cualificación automática por chatbot.",
      expectedOutcome:
        "Filtros instantáneos, leads más cualificados y liderazgo en búsquedas locales.",
      ctaText: "Construir plataforma PropTech",
    },
    "logistics-supply-chain": {
      name: "Logística y cadena de suministro",
      description:
        "Seguimiento de envíos en tiempo real, portales de despacho, optimización cloud y modernización de flotas.",
      aravApproach:
        "Modernizamos backends de seguimiento y optimizamos el consumo de recursos en la nube.",
      expectedOutcome:
        "Seguimiento preciso en tiempo real, más de 30 % de ahorro cloud y despacho automatizado.",
      ctaText: "Optimizar cadena de suministro",
    },
    "startups-scaleups": {
      name: "Startups y scale-ups de alto crecimiento",
      description:
        "Desarrollo MVP rápido, validación de arquitectura, CTO fraccional y refuerzo de ingeniería.",
      aravApproach:
        "Aportamos bases Next.js probadas, liderazgo técnico estratégico y pods dedicados listos en días.",
      expectedOutcome:
        "Lanzamiento 2× más rápido con arquitectura limpia, escalable y sin deuda técnica temprana.",
      ctaText: "Acelerar MVP de startup",
    },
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
