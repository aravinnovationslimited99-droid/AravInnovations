import type { SupportedLocale } from "@/lib/i18n/config";
import { buyerFAQs, aiPortfolioFAQs, type FAQItem } from "./faqs";

const LOCALIZED_BUYER_FAQS: Partial<Record<Exclude<SupportedLocale, "en">, FAQItem[]>> = {
  hi: [
    {
      question: "आरव इनोवेशन व्यवसायों को तकनीक और डिजिटल विकास को जोड़ने में कैसे मदद करता है?",
      answer: "हम कार्यकारी IT परामर्श, कस्टम सॉफ्टवेयर इंजीनियरिंग, AI कार्यप्रवाह स्वचालन, परफॉर्मेंस मार्केटिंग और तकनीकी SEO को एक ही जुड़े हुए पारिस्थितिकी तंत्र में एकीकृत करते हैं।",
      category: "रणनीति और एकीकरण",
    },
    {
      question: "आरव इनोवेशन किन उद्योगों के साथ काम करता है?",
      answer: "हम भारत और UAE में FinTech, B2B SaaS, हेल्थकेयर, प्रोफेशनल सर्विसेज, ई-कॉमर्स, एजुकेशन, मैन्युफैक्चरिंग, रियल एस्टेट, लॉजिस्टिक्स और हाई-ग्रोथ स्केल-अप्स सहित 10 क्षेत्रों में काम करते हैं।",
      category: "उद्योग",
    },
    {
      question: "आरव इनोवेशन किसी नए तकनीकी या डिजिटल परिवर्तन प्रोजेक्ट को कैसे संचालित करता है?",
      answer: "हर प्रोजेक्ट 5-चरणीय प्रक्रिया का पालन करता है: खोज और ऑडिट → आर्किटेक्चरल स्कोप → एजाइल स्प्रिंट इंजीनियरिंग → अनुपालन और शासन → प्रोडक्शन लॉन्च और निरंतर अनुकूलन। 100% बौद्धिक संपदा ग्राहक की रहती है।",
      category: "पद्धति",
    },
    {
      question: "क्या आरव इनोवेशन किसी मौजूदा आंतरिक तकनीक या मार्केटिंग टीम के साथ काम कर सकता है?",
      answer: "हाँ। हम अक्सर आंतरिक CIO, CTO और मार्केटिंग प्रमुखों के साथ समर्पित स्टाफ ऑगमेंटेशन पॉड्स या फ्रैक्शनल डायरेक्टर्स के रूप में जुड़ते हैं।",
      category: "स्टाफ ऑगमेंटेशन",
    },
    {
      question: "मैं आरव इनोवेशन के साथ अपनी आवश्यकताओं पर कैसे चर्चा कर सकता हूँ?",
      answer: "आप परामर्श शेड्यूल करके या हमारे संपर्क फॉर्म के माध्यम से पूछताछ जमा करके चर्चा शुरू कर सकते हैं। हमारे वरिष्ठ निदेशक गोपनीयता (NDA) के तहत समीक्षा करेंगे।",
      category: "परामर्श और स्कोपिंग",
    },
  ],
  ar: [
    {
      question: "كيف تساعد آراف إينوفيشينز الشركات على الجمع بين التكنولوجيا والنمو الرقمي؟",
      answer: "نوحّد استشارات تقنية المعلومات التنفيذية، وتطوير البرمجيات المخصصة، وأتمتة الذكاء الاصطناعي، والتسويق القائم على الأداء، وتحسين محركات البحث التقني ضمن منظومة متكاملة واحدة.",
      category: "الاستراتيجية والتكامل",
    },
    {
      question: "ما هي القطاعات التي تعمل معها آراف إينوفيشينز؟",
      answer: "نعمل عبر 10 قطاعات تشمل التكنولوجيا المالية، SaaS، الرعاية الصحية، الخدمات المهنية، التجارة الإلكترونية، التعليم، التصنيع، العقارات، اللوجستيات، والشركات سريعة النمو في الهند والإمارات.",
      category: "القطاعات",
    },
    {
      question: "كيف تدير آراف إينوفيشينز مشاريع التحول الرقمي الجديدة؟",
      answer: "يتبع كل مشروع دورة من 5 خطوات: الاكتشاف والتدقيق ← نطاق البنية التقنية ← التطوير المرن ← الامتثال والحوكمة ← الإطلاق والتحسين المستمر. وتبقى الملكية الفكرية 100% للعميل.",
      category: "المنهجية",
    },
    {
      question: "هل يمكن لآراف إينوفيشينز العمل مع فريق تقنية أو تسويق داخلي حالي؟",
      answer: "نعم، نندمج غالباً كفرق متخصصة لتعزيز الكوادر إلى جانب قادة التقنية والتسويق الداخليين لتسريع الإنجاز وتجاوز الاختناقات.",
      category: "تعزيز الكوادر",
    },
    {
      question: "كيف يمكنني مناقشة متطلباتي مع آراف إينوفيشينز؟",
      answer: "يمكنك بدء النقاش بحجز استشارة أو إرسال استفسار عبر نموذج التواصل لدينا. سيراجع مدير ممارسة أول طلبك بسرية تامة (NDA).",
      category: "الاستشارة وتحديد النطاق",
    },
  ],
  de: [
    {
      question: "Wie hilft Arav Innovations Unternehmen, Technologie und digitales Wachstum zu verbinden?",
      answer: "Wir vereinen IT-Beratung, individuelle Softwareentwicklung, KI-Automatisierung, Performance-Marketing und technisches SEO in einem integrierten Ökosystem.",
      category: "Strategie & Integration",
    },
    {
      question: "Mit welchen Branchen arbeitet Arav Innovations?",
      answer: "Wir arbeiten in 10 Branchen, darunter FinTech, B2B-SaaS, Healthcare, Professional Services, E-Commerce, EdTech, Industrie, Immobilien, Logistik und wachstumsstarke Scale-ups in Indien und den VAE.",
      category: "Branchen",
    },
    {
      question: "Wie geht Arav Innovations bei neuen Transformationsprojekten vor?",
      answer: "Jedes Projekt folgt einem 5-Schritte-Lebenszyklus: Analyse & Audit → Architektur-Scope → Agile Entwicklung → Compliance & Governance → Launch & laufende Optimierung. 100% IP bleibt beim Kunden.",
      category: "Methodik",
    },
    {
      question: "Kann Arav Innovations mit bestehenden internen Teams zusammenarbeiten?",
      answer: "Ja. Wir integrieren uns häufig als spezialisierte Staff-Augmentation-Pods neben internen CIOs, CTOs und Marketing-Leads.",
      category: "Staff Augmentation",
    },
    {
      question: "Wie kann ich meine Anforderungen mit Arav Innovations besprechen?",
      answer: "Starten Sie ein Gespräch über unser Kontaktformular oder vereinbaren Sie eine Beratung. Ein Senior-Director prüft Ihre Anfrage streng vertraulich (NDA).",
      category: "Beratung & Scoping",
    },
  ],
  fr: [
    {
      question: "Comment Arav Innovations aide-t-il les entreprises à combiner technologie et croissance numérique ?",
      answer: "Nous unifions le conseil IT, le développement logiciel sur mesure, l'automatisation IA, le marketing de performance et le SEO technique dans un écosystème unique.",
      category: "Stratégie et intégration",
    },
    {
      question: "Avec quels secteurs Arav Innovations travaille-t-il ?",
      answer: "Nous intervenons dans 10 secteurs incluant la FinTech, le SaaS B2B, la santé, les services professionnels, l'e-commerce, l'EdTech, l'industrie, l'immobilier, la logistique et les scale-ups en Inde et aux ÉAU.",
      category: "Secteurs",
    },
    {
      question: "Comment Arav Innovations aborde-t-il un nouveau projet de transformation ?",
      answer: "Chaque mission suit 5 étapes : Découverte et audit → Architecture → Sprints agiles → Conformité et gouvernance → Lancement et optimisation. 100% de la propriété intellectuelle appartient au client.",
      category: "Méthodologie",
    },
    {
      question: "Arav Innovations peut-il collaborer avec une équipe interne existante ?",
      answer: "Oui. Nous intervenons régulièrement en renfort d'équipe spécialisé aux côtés des CIO, CTO et responsables marketing internes.",
      category: "Renfort d'équipe",
    },
    {
      question: "Comment puis-je discuter de mes besoins avec Arav Innovations ?",
      answer: "Vous pouvez planifier une consultation ou envoyer une demande via notre formulaire de contact. Un directeur senior examinera votre projet sous confidentialité (NDA).",
      category: "Consultation et cadrage",
    },
  ],
  es: [
    {
      question: "¿Cómo ayuda Arav Innovations a combinar tecnología y crecimiento digital?",
      answer: "Unificamos consultoría TI ejecutiva, desarrollo de software a medida, automatización con IA, marketing de rendimiento y SEO técnico en un solo ecosistema conectado.",
      category: "Estrategia e integración",
    },
    {
      question: "¿Con qué industrias trabaja Arav Innovations?",
      answer: "Trabajamos en 10 sectores incluyendo FinTech, SaaS B2B, salud, servicios profesionales, e-commerce, EdTech, manufactura, bienes raíces, logística y scale-ups en India y EAU.",
      category: "Industrias",
    },
    {
      question: "¿Cómo aborda Arav Innovations un nuevo proyecto de transformación digital?",
      answer: "Cada proyecto sigue 5 etapas: Descubrimiento y auditoría → Alcance arquitectónico → Ingeniería ágil → Cumplimiento y gobernanza → Lanzamiento y optimización continua. El 100% de la PI pertenece al cliente.",
      category: "Metodología",
    },
    {
      question: "¿Puede Arav Innovations trabajar con un equipo interno existente?",
      answer: "Sí. Nos integramos con frecuencia como pods especializados junto a CIO, CTO y líderes de marketing internos.",
      category: "Ampliación de personal",
    },
    {
      question: "¿Cómo puedo discutir mis requisitos con Arav Innovations?",
      answer: "Puedes iniciar una conversación reservando una consulta o enviando una solicitud en nuestro formulario de contacto bajo estricta confidencialidad (NDA).",
      category: "Consultoría y alcance",
    },
  ],
};

export function getLocalizedBuyerFAQs(locale: string): FAQItem[] {
  if (locale === "en") return buyerFAQs;
  return LOCALIZED_BUYER_FAQS[locale as Exclude<SupportedLocale, "en">] || buyerFAQs;
}

const LOCALIZED_AI_FAQS: Partial<Record<Exclude<SupportedLocale, "en">, FAQItem[]>> = {
  hi: [
    {
      question: "AI का उपयोग करते समय आप हमारे कॉर्पोरेट डेटा की सुरक्षा कैसे सुनिश्चित करते हैं?",
      answer: "हम एंटरप्राइज़ ज़ीरो-डेटा-रिटेंशन API, निजी वेक्टर स्टोरेज और भूमिका-आधारित एक्सेस नियंत्रण लागू करते हैं। आपके मालिकाना डेटा का उपयोग कभी भी सार्वजनिक मॉडल को प्रशिक्षित करने के लिए नहीं किया जाता। सभी डेटा AES-256-GCM के साथ एन्क्रिप्ट होता है।",
      category: "सुरक्षा और गोपनीयता",
    },
    {
      question: "क्या AI समाधानों को हमारे मौजूदा CRM और ERP टूल में एकीकृत किया जा सकता है?",
      answer: "हाँ। हम सुरक्षित API, मिडलवेयर और कस्टम कनेक्टर्स के माध्यम से Salesforce, SAP, Oracle और अन्य एंटरप्राइज़ सिस्टम के साथ सहज एकीकरण करते हैं।",
      category: "एकीकरण",
    },
    {
      question: "AI समाधान लागू करने की सामान्य समय-सीमा क्या होती है?",
      answer: "अधिकांश प्रोजेक्ट 5-चरणीय प्रक्रिया अपनाते हैं: (1) प्रूफ ऑफ कॉन्सेप्ट (2 सप्ताह), (2) AI समाधान और एकीकरण (3-4 सप्ताह), (3) एंटरप्राइज़ सिस्टम एकीकरण (2-3 सप्ताह), (4) सुरक्षा और गोपनीयता ट्यूनिंग (1-2 सप्ताह), (5) परिनियोजन और निगरानी। कुल: 8-12 सप्ताह।",
      category: "समय-सीमा और प्रक्रिया",
    },
    {
      question: "आप AI मॉडल में भ्रम (hallucination) और सटीकता को कैसे संभालते हैं?",
      answer: "हम सटीकता के लिए गार्डरेल, फॉलबैक, भूमिका-आधारित अनुमतियाँ और RAG (Retrieval-Augmented Generation) लागू करते हैं, जो गलत उत्तरों को 85%+ कम करता है।",
      category: "AI गुणवत्ता",
    },
    {
      question: "आपके AI अनुपालन और सुरक्षा मूल्यांकन में क्या शामिल है?",
      answer: "हम GDPR, DPDP, SOX और उद्योग-विशिष्ट अनुपालन के लिए आपके AI कार्यान्वयन का ऑडिट करते हैं। इसमें विस्तृत सुरक्षा मूल्यांकन, जोखिम मैट्रिक्स और निरंतर निगरानी योजना शामिल होती है।",
      category: "अनुपालन",
    },
  ],
  ar: [
    {
      question: "كيف تضمنون بقاء بياناتنا المؤسسية آمنة عند استخدام الذكاء الاصطناعي؟",
      answer: "نطبق واجهات API بدون احتفاظ بالبيانات، وتخزيناً خاصاً للمتجهات، وضوابط وصول قائمة على الأدوار. لا تُستخدم بياناتك أبداً لتدريب النماذج العامة، وتُشفّر جميع البيانات باستخدام AES-256-GCM.",
      category: "الأمن والخصوصية",
    },
    {
      question: "هل يمكن دمج حلول الذكاء الاصطناعي في أدوات CRM و ERP الحالية لدينا؟",
      answer: "نعم، نتخصص في التكامل السلس مع Salesforce و SAP و Oracle وغيرها من الأنظمة المؤسسية عبر واجهات API آمنة وموصلات مخصصة.",
      category: "التكامل",
    },
    {
      question: "ما هو الجدول الزمني المعتاد لتنفيذ حل الذكاء الاصطناعي؟",
      answer: "يتبع معظم المشاريع 5 مراحل: إثبات المفهوم (أسبوعان)، بناء الحلول (3-4 أسابيع)، التكامل المؤسسي (2-3 أسابيع)، ضبط الأمان والخصوصية (1-2 أسبوع)، ثم الإطلاق والمراقبة. الإجمالي: 8-12 أسبوعاً.",
      category: "الجدول الزمني والعملية",
    },
    {
      question: "كيف تتعاملون مع الدقة ومنع الهلوسة في نماذج الذكاء الاصطناعي؟",
      answer: "نطبق ضوابط أمان، وآليات احتياطية، ومنهجية RAG لربط إجابات الذكاء الاصطناعي بقاعدة معرفتك الداخلية مما يقلل الهلوسة بنسبة تتجاوز 85%.",
      category: "جودة الذكاء الاصطناعي",
    },
    {
      question: "ماذا يشمل تقييم الامتثال وأمن الذكاء الاصطناعي لديكم؟",
      answer: "ندقق تطبيقك للذكاء الاصطناعي وفق GDPR و DPDP و SOX، مع تقديم تقييم أمني مفصل ومصفوفة مخاطر وخطة تنفيذ ضوابط ومراقبة مستمرة.",
      category: "الامتثال",
    },
  ],
  de: [
    {
      question: "Wie stellen Sie sicher, dass unsere Unternehmensdaten beim Einsatz von KI sicher bleiben?",
      answer: "Wir nutzen Enterprise-Zero-Data-Retention-APIs, privaten Vektorspeicher und rollenbasierte Zugriffskontrollen. Ihre Daten werden niemals zum Training öffentlicher Modelle verwendet und mit AES-256-GCM verschlüsselt.",
      category: "Sicherheit & Datenschutz",
    },
    {
      question: "Können KI-Lösungen in unsere bestehenden CRM- und ERP-Tools integriert werden?",
      answer: "Ja. Wir integrieren nahtlos mit Salesforce, SAP, Oracle und anderen Enterprise-Systemen über sichere APIs und maßgeschneiderte Konnektoren.",
      category: "Integration",
    },
    {
      question: "Wie sieht der typische Zeitplan für die Einführung einer KI-Lösung aus?",
      answer: "Die meisten Projekte folgen 5 Schritten: Proof of Concept (2 Wochen), KI-Entwicklung (3-4 Wochen), Systemintegration (2-3 Wochen), Sicherheits-Tuning (1-2 Wochen), Deployment & Monitoring. Gesamt: 8-12 Wochen.",
      category: "Zeitplan & Prozess",
    },
    {
      question: "Wie gehen Sie mit Halluzinationen und Genauigkeit in KI-Modellen um?",
      answer: "Wir setzen Guardrails, Fallbacks, Berechtigungen und RAG ein, um Antworten in Ihrer Wissensbasis zu verankern und Halluzinationen um über 85% zu reduzieren.",
      category: "KI-Qualität",
    },
    {
      question: "Was beinhaltet Ihre KI-Compliance- und Sicherheitsbewertung?",
      answer: "Wir prüfen Ihre KI-Implementierung auf GDPR, DPDP, SOX und branchenspezifische Vorgaben inklusive Sicherheitsbericht, Risikomatrix und Guardrail-Plan.",
      category: "Compliance",
    },
  ],
  fr: [
    {
      question: "Comment garantissez-vous la sécurité de nos données avec l'IA ?",
      answer: "Nous mettons en œuvre des API sans rétention de données, un stockage vectoriel privé et des contrôles d'accès basés sur les rôles. Vos données ne servent jamais à entraîner des modèles publics et sont chiffrées en AES-256-GCM.",
      category: "Sécurité et confidentialité",
    },
    {
      question: "Les solutions IA peuvent-elles être intégrées à nos outils CRM et ERP existants ?",
      answer: "Oui. Nous intégrons vos systèmes Salesforce, SAP, Oracle et autres via des API sécurisées et des connecteurs sur mesure sans migration lourde.",
      category: "Intégration",
    },
    {
      question: "Quel est le délai habituel pour déployer une solution IA ?",
      answer: "La plupart des projets suivent 5 étapes : POC (2 semaines), développement IA (3-4 semaines), intégration systèmes (2-3 semaines), sécurité (1-2 semaines), déploiement et suivi. Total : 8 à 12 semaines.",
      category: "Calendrier et processus",
    },
    {
      question: "Comment gérez-vous les hallucinations et la précision des modèles IA ?",
      answer: "Nous appliquons des garde-fous, des mécanismes de secours et une approche RAG ancrée dans votre base de connaissances interne, réduisant les hallucinations de plus de 85%.",
      category: "Qualité IA",
    },
    {
      question: "Que comprend votre évaluation de conformité et sécurité IA ?",
      answer: "Nous auditons votre solution selon GDPR, DPDP et SOX, avec un rapport de sécurité détaillé, une matrice des risques et un plan de surveillance continue.",
      category: "Conformité",
    },
  ],
  es: [
    {
      question: "¿Cómo garantizan que nuestros datos corporativos permanezcan seguros al usar IA?",
      answer: "Implementamos API de retención cero, almacenamiento vectorial privado y controles de acceso basados en roles. Sus datos nunca se usan para entrenar modelos públicos y se cifran con AES-256-GCM.",
      category: "Seguridad y privacidad",
    },
    {
      question: "¿Se pueden integrar las soluciones de IA con nuestros CRM y ERP actuales?",
      answer: "Sí. Nos especializamos en integración fluida con Salesforce, SAP, Oracle y otros sistemas empresariales mediante API seguras y conectores personalizados.",
      category: "Integración",
    },
    {
      question: "¿Cuál es el plazo típico para implementar una solución de IA?",
      answer: "La mayoría de proyectos sigue 5 etapas: Prueba de concepto (2 semanas), desarrollo IA (3-4 semanas), integración (2-3 semanas), seguridad y privacidad (1-2 semanas), despliegue y monitoreo. Total: 8-12 semanas.",
      category: "Plazo y proceso",
    },
    {
      question: "¿Cómo manejan las alucinaciones y la precisión en los modelos de IA?",
      answer: "Implementamos controles, respaldos, permisos y arquitectura RAG basada en su conocimiento interno, reduciendo las alucinaciones en más de un 85%.",
      category: "Calidad de IA",
    },
    {
      question: "¿Qué incluye su evaluación de cumplimiento y seguridad de IA?",
      answer: "Auditamos su implementación según GDPR, DPDP y SOX, entregando evaluación de seguridad, matriz de riesgos, plan de controles y monitoreo continuo.",
      category: "Cumplimiento",
    },
  ],
};

export function getLocalizedAIPortfolioFAQs(locale: string): FAQItem[] {
  if (locale === "en") return aiPortfolioFAQs;
  return LOCALIZED_AI_FAQS[locale as Exclude<SupportedLocale, "en">] || aiPortfolioFAQs;
}
