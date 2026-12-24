import type { SupportedLocale } from "@/lib/i18n/config";

export interface WebDevPageCopy {
  hero: {
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
    keywordTags: string[];
  };
  visualBreak: {
    imageAlt: string;
    badge: string;
    heading: string;
    description: string;
    experienceAreas: Array<{ num: string; title: string; subtitle: string; description: string }>;
  };
  capabilities: {
    badge: string;
    heading: string;
    description: string;
    items: Array<{ num: string; title: string; description: string; techLayer: string }>;
  };
  architectureFlow: {
    badge: string;
    heading: string;
    description: string;
    stageLabel: string;
    deliverablesLabel: string;
    stages: Array<{ id: string; num: string; title: string; subtitle: string; desc: string; deliverables: string[] }>;
  };
  pillars: Array<{ title: string; desc: string }>;
  engagement: {
    badge: string;
    heading: string;
    description: string;
    models: Array<{ title: string; subtitle: string; description: string; bestFor: string[] }>;
  };
  insights: {
    badge: string;
    heading: string;
    exploreAll: string;
    readArticle: string;
  };
  ceoContext: string;
  faq: {
    badge: string;
    heading: string;
    items: Array<{ q: string; a: string }>;
  };
  ecosystem: {
    eyebrow: string;
    heading: string;
    services: Array<{ name: string; href: string }>;
  };
  finalCta: {
    badge: string;
    heading: string;
    description: string;
    primaryBtn: string;
    secondaryBtn: string;
    trustItems: string[];
  };
}

const WEB_DEV_EN: WebDevPageCopy = {
  hero: {
    ctaPrimary: "Build Digital Product",
    ctaSecondary: "Explore Capabilities",
    imageAlt: "Web & Application Development Strategy",
    keywordTags: [
      "Product Strategy",
      "UX/UI Design",
      "Full-Stack Engineering",
      "REST & GraphQL APIs",
      "Multi-Cloud",
      "Performance & Scale",
    ],
  },
  visualBreak: {
    imageAlt: "Arav Innovations Web Application Architecture",
    badge: "DIGITAL PRODUCT ENGINEERING",
    heading: "From User Journey to Business-Critical Application",
    description:
      "Your digital product is the operational backbone your customers use and your team relies on. We unify frontend experience, backend microservices, database architecture, and deployment pipelines into a single development lifecycle.",
    experienceAreas: [
      {
        num: "01",
        title: "User Experience",
        subtitle: "Intuitive Interfaces",
        description: "Interfaces designed around accessibility, responsive navigation, and frictionless user flows.",
      },
      {
        num: "02",
        title: "Engineering",
        subtitle: "Full-Stack Architecture",
        description: "Reliable frontend components, backend services, API integrations, and database schemas.",
      },
      {
        num: "03",
        title: "Evolution",
        subtitle: "Scalable Infrastructure",
        description: "Clean codebase engineered for continuous monitoring, automated updates, and feature expansion.",
      },
    ],
  },
  capabilities: {
    badge: "ENGINEERING SCOPE",
    heading: "Product Engineering Capabilities",
    description:
      "End-to-end development services for web platforms, multi-tenant SaaS products, native/cross-platform mobile apps, and integration infrastructure.",
    items: [
      {
        num: "01",
        title: "Corporate Web Platforms & Portals",
        description:
          "Enterprise web platforms and corporate portals engineered for fast loading, technical SEO, and conversion retention.",
        techLayer: "Frontend & Content Platforms",
      },
      {
        num: "02",
        title: "Custom Software & SaaS Applications",
        description:
          "Bespoke web applications, SaaS multi-tenant platforms, internal portals, and automated workflow engines.",
        techLayer: "Full-Stack Application & SaaS",
      },
      {
        num: "03",
        title: "Mobile Application Development",
        description:
          "iOS and Android mobile platforms designed with clear user flows, offline capability, and reliable backend sync.",
        techLayer: "iOS & Android Ecosystem",
      },
      {
        num: "04",
        title: "API & System Integration",
        description:
          "Connect applications, microservices, databases, CRM/ERP platforms, and payment services through secure API architecture.",
        techLayer: "REST & GraphQL Gateways",
      },
    ],
  },
  architectureFlow: {
    badge: "CONNECTED ARCHITECTURE",
    heading: "8-Stage Product Architecture Lifecycle",
    description:
      "Select any stage below to explore how discovery, design, frontend, application logic, data, integrations, and deployment link together.",
    stageLabel: "STAGE",
    deliverablesLabel: "Key Deliverables:",
    stages: [
      {
        id: "DISCOVER",
        num: "01",
        title: "DISCOVER",
        subtitle: "Product Strategy & Scoping",
        desc: "Business goals, target user profiles, operational workflows, and functional requirements.",
        deliverables: ["Product Vision Specification", "Workflow Requirements Map", "Architecture Blueprint"],
      },
      {
        id: "DESIGN",
        num: "02",
        title: "DESIGN",
        subtitle: "Information Architecture & UX",
        desc: "User journey maps, wireframes, interactive prototypes, and reusable component systems.",
        deliverables: ["Component Design System", "High-Fidelity Wireframes", "Accessibility Guidelines"],
      },
      {
        id: "EXPERIENCE",
        num: "03",
        title: "EXPERIENCE",
        subtitle: "Frontend Interface Engineering",
        desc: "Responsive web interfaces, micro-interactions, state management, and page speed.",
        deliverables: ["React / Next.js Component Library", "Responsive Layout Engine", "Client State Setup"],
      },
      {
        id: "APPLICATION",
        num: "04",
        title: "APPLICATION",
        subtitle: "Business Logic & Services",
        desc: "Backend services, API routes, authentication/authorization controllers, and error handling.",
        deliverables: ["API Routes", "OAuth & RBAC Controllers", "Core Domain Services"],
      },
      {
        id: "DATA",
        num: "05",
        title: "DATA",
        subtitle: "Databases & Storage",
        desc: "Relational data modeling, in-memory caching, indexing, and secure record storage.",
        deliverables: ["PostgreSQL Schema", "Redis Caching Layer", "Data Access Pipeline"],
      },
      {
        id: "INTEGRATE",
        num: "06",
        title: "INTEGRATE",
        subtitle: "Third-Party Connectors",
        desc: "Payment processing, CRM integrations, ERP connectors, and asynchronous webhooks.",
        deliverables: ["Payment Connectors", "CRM & ERP Sync", "Webhook Event Handler"],
      },
      {
        id: "DEPLOY",
        num: "07",
        title: "DEPLOY",
        subtitle: "Cloud Deployment & CI/CD",
        desc: "Containerization, automated CI/CD build pipelines, and production cloud infrastructure.",
        deliverables: ["Cloud Production Setup", "Automated CI/CD Pipeline", "Environment Config"],
      },
      {
        id: "IMPROVE",
        num: "08",
        title: "IMPROVE",
        subtitle: "Performance Telemetry",
        desc: "Telemetry monitoring, error logging, performance tuning, and feature iterations.",
        deliverables: ["Real-User Analytics", "Security & Health Logs", "Feature Roadmap"],
      },
    ],
  },
  pillars: [
    {
      title: "Performance",
      desc: "Fast client/server rendering, asset optimization, code-splitting, and Core Web Vitals speed.",
    },
    {
      title: "Accessibility",
      desc: "Interfaces designed to remain usable across screen sizes, touch inputs, and assistive technology.",
    },
    {
      title: "Reliability",
      desc: "Clean architecture, automated validation, error monitoring, and controlled release pipelines.",
    },
    {
      title: "Security",
      desc: "Authentication setup, role-based authorization, encrypted data handling, and input validation.",
    },
  ],
  engagement: {
    badge: "ENGAGEMENT MODELS",
    heading: "Flexible Product Delivery Models",
    description:
      "Choose how we collaborate: from end-to-end product builds to legacy application modernization or dedicated developer squads.",
    models: [
      {
        title: "PRODUCT BUILD",
        subtitle: "New Product Engineering",
        description: "For organizations building a new digital product from initial scoping to release.",
        bestFor: ["New Web Platforms", "Custom SaaS Applications", "Customer Portals"],
      },
      {
        title: "PRODUCT TRANSFORMATION",
        subtitle: "Application Modernization",
        description: "For refactoring, updating, or modernizing existing applications and legacy platforms.",
        bestFor: ["Legacy System Refactoring", "UX/UI Modernization", "Performance Tuning"],
      },
      {
        title: "EXTENDED TEAM",
        subtitle: "Dedicated Developer Squads",
        description: "For teams needing dedicated technical capability to accelerate product delivery.",
        bestFor: ["Dedicated Full-Stack Squads", "Feature Backlog Execution", "Technical Support"],
      },
    ],
  },
  insights: {
    badge: "PRODUCT INSIGHTS",
    heading: "Web Engineering & SaaS Insights",
    exploreAll: "Explore All Insights",
    readArticle: "Read Article",
  },
  ceoContext: "His perspective shapes software architecture that supports long-term growth.",
  faq: {
    badge: "QUESTIONS & ANSWERS",
    heading: "Frequently Asked Questions",
    items: [
      {
        q: "What types of web applications does Arav Innovations build?",
        a: "We engineer digital products: including custom SaaS platforms, corporate web platforms, customer portals, internal workflow dashboards, content systems, and custom API-driven software.",
      },
      {
        q: "Can you improve an existing application?",
        a: "Yes. We audit and modernize existing applications through UI/UX refactoring, frontend upgrades, API integration, database optimization, and cloud migration.",
      },
      {
        q: "Do you engineer both frontend and backend?",
        a: "Yes. We operate as a full-stack digital product engineering team covering frontend user interfaces (React/Next.js), server backend logic, databases, API gateways, and cloud deployment infrastructure.",
      },
      {
        q: "Can you integrate third-party systems?",
        a: "Yes. We design custom integration pipelines connecting applications with CRM platforms (Salesforce, HubSpot), payment gateways (Stripe), ERP systems, authentication providers (OAuth/SSO), and REST/GraphQL APIs.",
      },
      {
        q: "Do you provide ongoing support after launch?",
        a: "Yes. We offer post-launch optimization, feature enhancement, performance monitoring, dependency updates, and dedicated engineering squad support.",
      },
    ],
  },
  ecosystem: {
    eyebrow: "ARAV SERVICE ECOSYSTEM",
    heading: "Connected Enterprise Services",
    services: [
      { name: "IT Strategy & Implementation", href: "/services/it-strategy-implementation" },
      { name: "Digital Marketing & Brand", href: "/services/digital-marketing-brand-development" },
      { name: "Risk, Compliance & Governance", href: "/services/risk-compliance-governance" },
      { name: "Audit & Improvement", href: "/services/audit-improvement" },
      { name: "Training & Staff Augmentation", href: "/services/training-staff-augmentation" },
      { name: "SEO Services", href: "/services/seo-services" },
      { name: "AI Portfolio", href: "/services/ai-portfolio" },
    ],
  },
  finalCta: {
    badge: "BUILD YOUR DIGITAL PRODUCT WITH ARAV",
    heading: "Turn Your Product Architecture Into Reality",
    description:
      "Discuss your application requirements, technical stack options, and product roadmap with our engineering leads.",
    primaryBtn: "Build My Product",
    secondaryBtn: "Explore Services",
    trustItems: [
      "100% Source Code & IP Ownership",
      "Full-Stack Engineering & CI/CD Pipelines",
      "Strategy & Engineering Teams in Gurgaon & Dubai",
    ],
  },
};

const WEB_DEV_COPY: Record<SupportedLocale, WebDevPageCopy> = {
  en: WEB_DEV_EN,
  hi: {
    hero: {
      ctaPrimary: "डिजिटल उत्पाद बनाएं",
      ctaSecondary: "क्षमताएं देखें",
      imageAlt: "वेब और एप्लिकेशन विकास रणनीति",
      keywordTags: ["उत्पाद रणनीति", "UX/UI डिज़ाइन", "फुल-स्टैक इंजीनियरिंग", "REST और GraphQL API", "मल्टी-क्लाउड", "प्रदर्शन और स्केल"],
    },
    visualBreak: {
      imageAlt: "Arav Innovations वेब एप्लिकेशन आर्किटेक्चर",
      badge: "डिजिटल उत्पाद इंजीनियरिंग",
      heading: "उपयोगकर्ता यात्रा से बिज़नेस-क्रिटिकल एप्लिकेशन तक",
      description:
        "आपका डिजिटल उत्पाद वह परिचालन रीढ़ है जिसका उपयोग आपके ग्राहक और टीम करते हैं। हम फ्रंटएंड अनुभव, बैकएंड माइक्रोसर्विसेज़, डेटाबेस आर्किटेक्चर और डिप्लॉयमेंट पाइपलाइन को एक एकीकृत जीवनचक्र में जोड़ते हैं।",
      experienceAreas: [
        { num: "01", title: "उपयोगकर्ता अनुभव", subtitle: "सहज इंटरफ़ेस", description: "एक्सेसिबिलिटी, रिस्पॉन्सिव नेविगेशन और सुगम उपयोगकर्ता प्रवाह के लिए डिज़ाइन किए गए इंटरफ़ेस।" },
        { num: "02", title: "इंजीनियरिंग", subtitle: "फुल-स्टैक आर्किटेक्चर", description: "विश्वसनीय फ्रंटएंड घटक, बैकएंड सेवाएं, API एकीकरण और डेटाबेस स्कीमा।" },
        { num: "03", title: "विकास", subtitle: "स्केलेबल इन्फ्रास्ट्रक्चर", description: "निरंतर निगरानी, स्वचालित अपडेट और फीचर विस्तार के लिए तैयार क्लीन कोडबेस।" },
      ],
    },
    capabilities: {
      badge: "इंजीनियरिंग दायरा",
      heading: "उत्पाद इंजीनियरिंग क्षमताएं",
      description: "वेब प्लेटफॉर्म, मल्टी-टेनेंट SaaS उत्पाद, मोबाइल ऐप और एकीकरण इन्फ्रास्ट्रक्चर के लिए एंड-टू-एंड विकास सेवाएं।",
      items: [
        { num: "01", title: "कॉर्पोरेट वेब प्लेटफॉर्म और पोर्टल", description: "तेज़ लोडिंग, तकनीकी SEO और कन्वर्ज़न बनाए रखने के लिए इंजीनियर किए गए एंटरप्राइज़ वेब प्लेटफॉर्म।", techLayer: "फ्रंटएंड और कंटेंट प्लेटफॉर्म" },
        { num: "02", title: "कस्टम सॉफ़्टवेयर और SaaS एप्लिकेशन", description: "विशेष वेब एप्लिकेशन, मल्टी-टेनेंट SaaS प्लेटफॉर्म, आंतरिक पोर्टल और स्वचालित वर्कफ़्लो इंजन।", techLayer: "फुल-स्टैक एप्लिकेशन और SaaS" },
        { num: "03", title: "मोबाइल एप्लिकेशन विकास", description: "स्पष्ट यूज़र फ्लो, ऑफ़लाइन क्षमता और विश्वसनीय बैकएंड सिंक वाले iOS और Android प्लेटफॉर्म।", techLayer: "iOS और Android इकोसिस्टम" },
        { num: "04", title: "API और सिस्टम एकीकरण", description: "सुरक्षित API आर्किटेक्चर के माध्यम से एप्लिकेशन, डेटाबेस, CRM/ERP और पेमेंट सेवाओं को जोड़ें।", techLayer: "REST और GraphQL गेटवे" },
      ],
    },
    architectureFlow: {
      badge: "कनेक्टेड आर्किटेक्चर",
      heading: "8-चरणीय उत्पाद आर्किटेक्चर जीवनचक्र",
      description: "यह देखने के लिए किसी भी चरण का चयन करें कि खोज, डिज़ाइन, फ्रंटएंड, लॉजिक, डेटा, एकीकरण और डिप्लॉयमेंट कैसे जुड़ते हैं।",
      stageLabel: "चरण",
      deliverablesLabel: "मुख्य डिलीवरेबल्स:",
      stages: [
        { id: "DISCOVER", num: "01", title: "खोज", subtitle: "उत्पाद रणनीति और स्कोपिंग", desc: "व्यावसायिक लक्ष्य, उपयोगकर्ता प्रोफ़ाइल, वर्कफ़्लो और कार्यात्मक आवश्यकताएं।", deliverables: ["उत्पाद विज़न विनिर्देश", "वर्कफ़्लो आवश्यकता मानचित्र", "आर्किटेक्चर ब्लूप्रिंट"] },
        { id: "DESIGN", num: "02", title: "डिज़ाइन", subtitle: "सूचना आर्किटेक्चर और UX", desc: "उपयोगकर्ता यात्रा, वायरफ्रेम, इंटरैक्टिव प्रोटोटाइप और पुनः प्रयोज्य कंपोनेंट सिस्टम।", deliverables: ["कंपोनेंट डिज़ाइन सिस्टम", "हाई-फ़िडेलिटी वायरफ्रेम", "एक्सेसिबिलिटी दिशानिर्देश"] },
        { id: "EXPERIENCE", num: "03", title: "अनुभव", subtitle: "फ्रंटएंड इंटरफ़ेस इंजीनियरिंग", desc: "रिस्पॉन्सिव वेब इंटरफ़ेस, माइक्रो-इंटरैक्शन, स्टेट प्रबंधन और पेज स्पीड।", deliverables: ["React / Next.js कंपोनेंट लाइब्रेरी", "रिस्पॉन्सिव लेआउट इंजन", "क्लाइंट स्टेट सेटअप"] },
        { id: "APPLICATION", num: "04", title: "एप्लिकेशन", subtitle: "बिज़नेस लॉजिक और सेवाएं", desc: "बैकएंड सेवाएं, API रूट्स, ऑथेंटिकेशन/ऑथराइज़ेशन कंट्रोलर और एरर हैंडलिंग।", deliverables: ["API रूट्स", "OAuth और RBAC कंट्रोलर", "कोर डोमेन सेवाएं"] },
        { id: "DATA", num: "05", title: "डेटा", subtitle: "डेटाबेस और स्टोरेज", desc: "रिलेशनल डेटा मॉडलिंग, इन-मेमोरी कैशिंग, इंडेक्सिंग और सुरक्षित रिकॉर्ड स्टोरेज।", deliverables: ["PostgreSQL स्कीमा", "Redis कैशिंग लेयर", "डेटा एक्सेस पाइपलाइन"] },
        { id: "INTEGRATE", num: "06", title: "एकीकरण", subtitle: "थर्ड-पार्टी कनेक्टर", desc: "पेमेंट प्रोसेसिंग, CRM एकीकरण, ERP कनेक्टर और वेबहुक।", deliverables: ["पेमेंट कनेक्टर", "CRM और ERP सिंक", "वेबहुक इवेंट हैंडलर"] },
        { id: "DEPLOY", num: "07", title: "डिप्लॉय", subtitle: "क्लाउड डिप्लॉयमेंट और CI/CD", desc: "कंटेनरीकरण, स्वचालित CI/CD बिल्ड पाइपलाइन और प्रोडक्शन क्लाउड इन्फ्रास्ट्रक्चर।", deliverables: ["क्लाउड प्रोडक्शन सेटअप", "स्वचालित CI/CD पाइपलाइन", "एनवायरनमेंट कॉन्फ़िग"] },
        { id: "IMPROVE", num: "08", title: "सुधार", subtitle: "परफॉरमेंस टेलीमेट्री", desc: "टेलीमेट्री निगरानी, एरर लॉगिंग, प्रदर्शन सुधार और फीचर पुनरावृत्ति।", deliverables: ["रियल-यूज़र एनालिटिक्स", "सुरक्षा और स्वास्थ्य लॉग", "फीचर रोडमैप"] },
      ],
    },
    pillars: [
      { title: "प्रदर्शन", desc: "तेज़ क्लाइंट/सर्वर रेंडरिंग, एसेट अनुकूलन, कोड-स्प्लिटिंग और Core Web Vitals गति।" },
      { title: "सुगम्यता", desc: "विभिन्न स्क्रीन आकारों, टच इनपुट और सहायक तकनीक पर उपयोगी इंटरफ़ेस।" },
      { title: "विश्वसनीयता", desc: "क्लीन आर्किटेक्चर, स्वचालित सत्यापन, एरर निगरानी और नियंत्रित रिलीज़ पाइपलाइन।" },
      { title: "सुरक्षा", desc: "ऑथेंटिकेशन, रोल-आधारित एक्सेस, एन्क्रिप्टेड डेटा हैंडलिंग और इनपुट सत्यापन।" },
    ],
    engagement: {
      badge: "सहभागिता मॉडल",
      heading: "लचीले उत्पाद डिलीवरी मॉडल",
      description: "सहयोग का तरीका चुनें: नए उत्पाद निर्माण से लेकर लीगेसी आधुनिकीकरण या समर्पित डेवलपर स्क्वैड्स तक।",
      models: [
        { title: "उत्पाद निर्माण", subtitle: "नया उत्पाद इंजीनियरिंग", description: "प्रारंभिक स्कोपिंग से रिलीज़ तक नया डिजिटल उत्पाद बनाने वाले संगठनों के लिए।", bestFor: ["नए वेब प्लेटफॉर्म", "कस्टम SaaS एप्लिकेशन", "ग्राहक पोर्टल"] },
        { title: "उत्पाद रूपांतरण", subtitle: "एप्लिकेशन आधुनिकीकरण", description: "मौजूदा एप्लिकेशन और लीगेसी प्लेटफॉर्म को रिफैक्टर या आधुनिक बनाने के लिए।", bestFor: ["लीगेसी सिस्टम रिफैक्टरिंग", "UX/UI आधुनिकीकरण", "प्रदर्शन सुधार"] },
        { title: "विस्तारित टीम", subtitle: "समर्पित डेवलपर स्क्वैड्स", description: "उत्पाद डिलीवरी तेज़ करने हेतु समर्पित तकनीकी क्षमता की आवश्यकता वाली टीमों के लिए।", bestFor: ["समर्पित फुल-स्टैक स्क्वैड्स", "फीचर बैकलॉग निष्पादन", "तकनीकी सहायता"] },
      ],
    },
    insights: { badge: "उत्पाद इनसाइट्स", heading: "वेब इंजीनियरिंग और SaaS इनसाइट्स", exploreAll: "सभी इनसाइट्स देखें", readArticle: "लेख पढ़ें" },
    ceoContext: "उनका दृष्टिकोण ऐसे सॉफ़्टवेयर आर्किटेक्चर को आकार देता है जो दीर्घकालिक विकास का समर्थन करता है।",
    faq: {
      badge: "प्रश्न और उत्तर",
      heading: "अक्सर पूछे जाने वाले प्रश्न",
      items: [
        { q: "Arav Innovations किस प्रकार के वेब एप्लिकेशन बनाता है?", a: "हम कस्टम SaaS प्लेटफॉर्म, कॉर्पोरेट वेब प्लेटफॉर्म, ग्राहक पोर्टल, आंतरिक वर्कफ़्लो डैशबोर्ड, कंटेंट सिस्टम और API-आधारित सॉफ़्टवेयर बनाते हैं।" },
        { q: "क्या आप किसी मौजूदा एप्लिकेशन को बेहतर बना सकते हैं?", a: "हाँ। हम UI/UX रिफैक्टरिंग, फ्रंटएंड अपग्रेड, API एकीकरण, डेटाबेस अनुकूलन और क्लाउड माइग्रेशन के माध्यम से मौजूदा ऐप को आधुनिक बनाते हैं।" },
        { q: "क्या आप फ्रंटएंड और बैकएंड दोनों तैयार करते हैं?", a: "हाँ। हम React/Next.js फ्रंटएंड, बैकएंड लॉजिक, डेटाबेस, API गेटवे और क्लाउड डिप्लॉयमेंट कवर करते हैं।" },
        { q: "क्या आप थर्ड-पार्टी सिस्टम जोड़ सकते हैं?", a: "हाँ। हम CRM (Salesforce, HubSpot), पेमेंट गेटवे (Stripe), ERP, OAuth/SSO और REST/GraphQL API एकीकृत करते हैं।" },
        { q: "क्या आप लॉन्च के बाद सहायता प्रदान करते हैं?", a: "हाँ। हम पोस्ट-लॉन्च अनुकूलन, फीचर सुधार, प्रदर्शन निगरानी और समर्पित स्क्वैड सहायता प्रदान करते हैं।" },
      ],
    },
    ecosystem: {
      eyebrow: "ARAV सेवा इकोसिस्टम",
      heading: "जुड़ी हुई एंटरप्राइज़ सेवाएं",
      services: [
        { name: "IT रणनीति और कार्यान्वयन", href: "/services/it-strategy-implementation" },
        { name: "डिजिटल मार्केटिंग और ब्रांड", href: "/services/digital-marketing-brand-development" },
        { name: "जोखिम, अनुपालन और गवर्नेंस", href: "/services/risk-compliance-governance" },
        { name: "ऑडिट और सुधार", href: "/services/audit-improvement" },
        { name: "प्रशिक्षण और स्टाफ ऑग्मेंटेशन", href: "/services/training-staff-augmentation" },
        { name: "SEO सेवाएं", href: "/services/seo-services" },
        { name: "AI पोर्टफोलियो", href: "/services/ai-portfolio" },
      ],
    },
    finalCta: {
      badge: "ARAV के साथ अपना डिजिटल उत्पाद बनाएं",
      heading: "अपने उत्पाद आर्किटेक्चर को वास्तविकता में बदलें",
      description: "हमारे इंजीनियरिंग लीड्स के साथ अपनी एप्लिकेशन आवश्यकताओं, टेक स्टैक और रोडमैप पर चर्चा करें।",
      primaryBtn: "मेरा उत्पाद बनाएं",
      secondaryBtn: "सेवाएं देखें",
      trustItems: ["100% सोर्स कोड और IP स्वामित्व", "फुल-स्टैक इंजीनियरिंग और CI/CD पाइपलाइन", "गुड़गांव और दुबई में रणनीति व इंजीनियरिंग टीमें"],
    },
  },
  ar: {
    hero: {
      ctaPrimary: "ابنِ منتجك الرقمي",
      ctaSecondary: "استكشف القدرات",
      imageAlt: "استراتيجية تطوير الويب والتطبيقات",
      keywordTags: ["استراتيجية المنتج", "تصميم UX/UI", "هندسة Full-Stack", "واجهات REST وGraphQL", "سحابة متعددة", "الأداء والتوسع"],
    },
    visualBreak: {
      imageAlt: "بنية تطبيقات الويب من Arav Innovations",
      badge: "هندسة المنتجات الرقمية",
      heading: "من رحلة المستخدم إلى تطبيق حيوي للأعمال",
      description: "منتجك الرقمي هو العمود الفقري الذي يعتمد عليه عملاؤك وفريقك. نوحد تجربة الواجهة الأمامية والخدمات الخلفية وبنية قواعد البيانات وخطوط النشر في دورة حياة واحدة.",
      experienceAreas: [
        { num: "01", title: "تجربة المستخدم", subtitle: "واجهات بديهية", description: "واجهات مصممة لسهولة الوصول والتنقل السلس وتدفقات المستخدم المرنة." },
        { num: "02", title: "الهندسة", subtitle: "بنية Full-Stack", description: "مكونات واجهة أمامية موثوقة وخدمات خلفية وتكاملات API وقواعد بيانات." },
        { num: "03", title: "التطور", subtitle: "بنية قابلة للتوسع", description: "شيفرة نظيفة مهيأة للمراقبة المستمرة والتحديثات الآلية والتوسع المستقبلي." },
      ],
    },
    capabilities: {
      badge: "نطاق الهندسة",
      heading: "قدرات هندسة المنتجات",
      description: "خدمات تطوير شاملة لمنصات الويب ومنتجات SaaS متعددة المستأجرين وتطبيقات الجوال وبنية التكامل.",
      items: [
        { num: "01", title: "منصات الويب والبوابات المؤسسية", description: "منصات ويب مؤسسية مصممة للسرعة وSEO التقني ورفع معدلات التحويل.", techLayer: "الواجهات ومنصات المحتوى" },
        { num: "02", title: "البرمجيات المخصصة وتطبيقات SaaS", description: "تطبيقات ويب مخصصة ومنصات SaaS متعددة المستأجرين وبوابات داخلية مؤتمتة.", techLayer: "تطبيقات Full-Stack وSaaS" },
        { num: "03", title: "تطوير تطبيقات الجوال", description: "منصات iOS وAndroid بتدفقات واضحة ودعم العمل دون اتصال ومزامنة موثوقة.", techLayer: "منظومة iOS وAndroid" },
        { num: "04", title: "تكامل API والأنظمة", description: "ربط التطبيقات وقواعد البيانات ومنصات CRM/ERP وخدمات الدفع عبر واجهات API آمنة.", techLayer: "بوابات REST وGraphQL" },
      ],
    },
    architectureFlow: {
      badge: "بنية متصلة",
      heading: "دورة حياة بنية المنتج من 8 مراحل",
      description: "اختر أي مرحلة أدناه لاستكشاف كيف تترابط مراحل الاكتشاف والتصميم والواجهة والمنطق والبيانات والتكامل والنشر.",
      stageLabel: "المرحلة",
      deliverablesLabel: "المخرجات الرئيسية:",
      stages: [
        { id: "DISCOVER", num: "01", title: "الاكتشاف", subtitle: "استراتيجية المنتج والنطاق", desc: "أهداف الأعمال وملفات المستخدمين وسير العمل والمتطلبات الوظيفية.", deliverables: ["وثيقة رؤية المنتج", "خريطة متطلبات سير العمل", "مخطط البنية المعمارية"] },
        { id: "DESIGN", num: "02", title: "التصميم", subtitle: "هندسة المعلومات وUX", desc: "خرائط رحلة المستخدم والنماذج الأولية وأنظمة المكونات القابلة لإعادة الاستخدام.", deliverables: ["نظام تصميم المكونات", "نماذج أولية عالية الدقة", "إرشادات إمكانية الوصول"] },
        { id: "EXPERIENCE", num: "03", title: "التجربة", subtitle: "هندسة الواجهة الأمامية", desc: "واجهات ويب متجاوبة وتفاعلات دقيقة وإدارة الحالة وسرعة التحميل.", deliverables: ["مكتبة مكونات React / Next.js", "محرك تخطيط متجاوب", "إعداد حالة العميل"] },
        { id: "APPLICATION", num: "04", title: "التطبيق", subtitle: "منطق الأعمال والخدمات", desc: "الخدمات الخلفية ومسارات API والمصادقة ومعالجة الأخطاء.", deliverables: ["مسارات API", "متحكمات OAuth وRBAC", "خدمات النطاق الأساسية"] },
        { id: "DATA", num: "05", title: "البيانات", subtitle: "قواعد البيانات والتخزين", desc: "نمذجة البيانات العلائقية والتخزين المؤقت والفهرسة والتخزين الآمن.", deliverables: ["مخطط PostgreSQL", "طبقة تخزين مؤقت Redis", "خط وصول البيانات"] },
        { id: "INTEGRATE", num: "06", title: "التكامل", subtitle: "موصلات الطرف الثالث", desc: "معالجة المدفوعات وتكاملات CRM وERP وخطافات الويب.", deliverables: ["موصلات الدفع", "مزامنة CRM وERP", "معالج أحداث Webhook"] },
        { id: "DEPLOY", num: "07", title: "النشر", subtitle: "النشر السحابي وCI/CD", desc: "الحاويات وخطوط البناء الآلية CI/CD والبنية السحابية الإنتاجية.", deliverables: ["إعداد بيئة الإنتاج السحابية", "خط CI/CD مؤتمت", "تهيئة البيئة"] },
        { id: "IMPROVE", num: "08", title: "التحسين", subtitle: "قياس الأداء والمراقبة", desc: "مراقبة الأداء وتسجيل الأخطاء والضبط المستمر وتطوير الميزات.", deliverables: ["تحليلات المستخدمين الفعليين", "سجلات الأمان والصحة", "خارطة طريق الميزات"] },
      ],
    },
    pillars: [
      { title: "الأداء", desc: "عرض سريع للعميل والخادم وتحسين الأصول وتقسيم الشيفرة ومؤشرات Core Web Vitals." },
      { title: "إمكانية الوصول", desc: "واجهات قابلة للاستخدام عبر جميع الشاشات والتقنيات المساعدة." },
      { title: "الموثوقية", desc: "بنية نظيفة وتحقق آلي ومراقبة أخطاء وخطوط إطلاق محكومة." },
      { title: "الأمان", desc: "مصادقة وصلاحيات مبنية على الأدوار وتشفير البيانات والتحقق من المدخلات." },
    ],
    engagement: {
      badge: "نماذج التعاون",
      heading: "نماذج مرنة لتسليم المنتجات",
      description: "اختر أسلوب التعاون المناسب: من بناء منتج جديد بالكامل إلى تحديث الأنظمة القديمة أو فرق التطوير المخصصة.",
      models: [
        { title: "بناء المنتج", subtitle: "هندسة منتج جديد", description: "للمؤسسات التي تبني منتجاً رقمياً جديداً من تحديد النطاق إلى الإطلاق.", bestFor: ["منصات ويب جديدة", "تطبيقات SaaS مخصصة", "بوابات العملاء"] },
        { title: "تحويل المنتج", subtitle: "تحديث التطبيقات", description: "لإعادة هيكلة وتحديث التطبيقات القائمة والمنصات القديمة.", bestFor: ["إعادة هيكلة الأنظمة القديمة", "تحديث UX/UI", "تحسين الأداء"] },
        { title: "فريق ممتد", subtitle: "فرق مطورين مخصصة", description: "للفرق التي تحتاج قدرة تقنية مخصصة لتسريع تسليم المنتج.", bestFor: ["فرق Full-Stack مخصصة", "تنفيذ الميزات المتراكمة", "الدعم التقني"] },
      ],
    },
    insights: { badge: "رؤى المنتجات", heading: "رؤى هندسة الويب وSaaS", exploreAll: "استكشف جميع الرؤى", readArticle: "اقرأ المقال" },
    ceoContext: "تشكّل رؤيته بنية برمجية تدعم النمو طويل الأمد.",
    faq: {
      badge: "الأسئلة والأجوبة",
      heading: "الأسئلة الشائعة",
      items: [
        { q: "ما أنواع تطبيقات الويب التي تبنيها Arav Innovations؟", a: "نهندس منصات SaaS مخصصة ومنصات الويب المؤسسية وبوابات العملاء ولوحات سير العمل وأنظمة المحتوى والبرمجيات المعتمدة على API." },
        { q: "هل يمكنكم تحسين تطبيق قائم؟", a: "نعم. ندقق التطبيقات الحالية ونحدثها عبر تحسين UX/UI وترقية الواجهة وتكامل API وتحسين قواعد البيانات والانتقال السحابي." },
        { q: "هل تنفذون الواجهة الأمامية والخلفية معاً؟", a: "نعم. نغطي واجهات React/Next.js ومنطق الخادم وقواعد البيانات وبوابات API والنشر السحابي." },
        { q: "هل يمكنكم ربط أنظمة الطرف الثالث؟", a: "نعم. نربط التطبيقات بمنصات CRM وبوابات الدفع وأنظمة ERP ومزودي المصادقة وواجهات REST/GraphQL." },
        { q: "هل تقدمون دعماً مستمراً بعد الإطلاق؟", a: "نعم. نقدم تحسينات ما بعد الإطلاق وتطوير الميزات ومراقبة الأداء ودعم الفرق الهندسية المخصصة." },
      ],
    },
    ecosystem: {
      eyebrow: "منظومة خدمات ARAV",
      heading: "خدمات مؤسسية مترابطة",
      services: [
        { name: "استراتيجية تقنية المعلومات والتنفيذ", href: "/services/it-strategy-implementation" },
        { name: "التسويق الرقمي والعلامة التجارية", href: "/services/digital-marketing-brand-development" },
        { name: "المخاطر والامتثال والحوكمة", href: "/services/risk-compliance-governance" },
        { name: "التدقيق والتحسين", href: "/services/audit-improvement" },
        { name: "التدريب ودعم الكوادر", href: "/services/training-staff-augmentation" },
        { name: "خدمات SEO", href: "/services/seo-services" },
        { name: "محفظة الذكاء الاصطناعي", href: "/services/ai-portfolio" },
      ],
    },
    finalCta: {
      badge: "ابنِ منتجك الرقمي مع ARAV",
      heading: "حوّل بنية منتجك إلى واقع ملموس",
      description: "ناقش متطلبات تطبيقك وخيارات التقنيات وخارطة طريق المنتج مع قادة الهندسة لدينا.",
      primaryBtn: "ابنِ منتجي",
      secondaryBtn: "استكشف الخدمات",
      trustItems: ["ملكية كاملة للشيفرة المصدرية والملكية الفكرية", "هندسة Full-Stack وخطوط CI/CD", "فرق استراتيجية وهندسية في جورجاون ودبي"],
    },
  },
  de: {
    hero: {
      ctaPrimary: "Digitales Produkt bauen",
      ctaSecondary: "Kompetenzen entdecken",
      imageAlt: "Strategie für Web- und Anwendungsentwicklung",
      keywordTags: ["Produktstrategie", "UX/UI-Design", "Full-Stack-Engineering", "REST & GraphQL APIs", "Multi-Cloud", "Performance & Skalierung"],
    },
    visualBreak: {
      imageAlt: "Arav Innovations Webanwendungs-Architektur",
      badge: "DIGITALE PRODUKTENTWICKLUNG",
      heading: "Von der User Journey zur geschäftskritischen Anwendung",
      description: "Ihr digitales Produkt ist das operative Rückgrat für Kunden und Team. Wir vereinen Frontend, Backend-Microservices, Datenbanken und Deployments in einem einheitlichen Entwicklungszyklus.",
      experienceAreas: [
        { num: "01", title: "User Experience", subtitle: "Intuitive Oberflächen", description: "Barrierefreie, responsive Oberflächen und reibungslose Nutzerflüsse." },
        { num: "02", title: "Engineering", subtitle: "Full-Stack-Architektur", description: "Zuverlässige Frontend-Komponenten, Backend-Services, APIs und Datenbankschemas." },
        { num: "03", title: "Evolution", subtitle: "Skalierbare Infrastruktur", description: "Saubere Codebasis für kontinuierliches Monitoring, automatisierte Updates und Wachstum." },
      ],
    },
    capabilities: {
      badge: "ENGINEERING-UMFANG",
      heading: "Kompetenzen in der Produktentwicklung",
      description: "End-to-End-Entwicklung für Webplattformen, mandantenfähige SaaS-Produkte, mobile Apps und Integrationsinfrastruktur.",
      items: [
        { num: "01", title: "Unternehmens-Webplattformen & Portale", description: "Enterprise-Portale für schnelle Ladezeiten, technisches SEO und hohe Conversion.", techLayer: "Frontend & Content-Plattformen" },
        { num: "02", title: "Individuelle Software & SaaS-Anwendungen", description: "Maßgeschneiderte Web-Apps, Multi-Tenant-SaaS, interne Portale und Workflow-Engines.", techLayer: "Full-Stack-App & SaaS" },
        { num: "03", title: "Mobile App-Entwicklung", description: "iOS- und Android-Apps mit klaren Flows, Offline-Fähigkeit und zuverlässiger Synchronisation.", techLayer: "iOS- & Android-Ökosystem" },
        { num: "04", title: "API- & Systemintegration", description: "Sichere Verbindung von Anwendungen, Datenbanken, CRM/ERP und Bezahlsystemen.", techLayer: "REST- & GraphQL-Gateways" },
      ],
    },
    architectureFlow: {
      badge: "VERNETZTE ARCHITEKTUR",
      heading: "8-stufiger Produktarchitektur-Lebenszyklus",
      description: "Wählen Sie eine Phase, um zu sehen, wie Analyse, Design, Frontend, Logik, Daten, Integrationen und Deployment ineinandergreifen.",
      stageLabel: "PHASE",
      deliverablesLabel: "Wichtige Ergebnisse:",
      stages: [
        { id: "DISCOVER", num: "01", title: "ANALYSE", subtitle: "Produktstrategie & Scoping", desc: "Geschäftsziele, Nutzerprofile, Workflows und funktionale Anforderungen.", deliverables: ["Produktvisions-Spezifikation", "Workflow-Anforderungsplan", "Architektur-Blueprint"] },
        { id: "DESIGN", num: "02", title: "DESIGN", subtitle: "Informationsarchitektur & UX", desc: "User Journeys, Wireframes, interaktive Prototypen und Komponentensysteme.", deliverables: ["Komponenten-Designsystem", "High-Fidelity-Wireframes", "Barrierefreiheits-Richtlinien"] },
        { id: "EXPERIENCE", num: "03", title: "ERLEBNIS", subtitle: "Frontend-Engineering", desc: "Responsive Oberflächen, Mikro-Interaktionen, State-Management und Geschwindigkeit.", deliverables: ["React / Next.js Bibliothek", "Responsives Layout-System", "Client-State-Setup"] },
        { id: "APPLICATION", num: "04", title: "ANWENDUNG", subtitle: "Geschäftslogik & Services", desc: "Backend-Services, API-Routen, Authentifizierung und Fehlerbehandlung.", deliverables: ["API-Routen", "OAuth- & RBAC-Controller", "Kern-Domain-Services"] },
        { id: "DATA", num: "05", title: "DATEN", subtitle: "Datenbanken & Speicherung", desc: "Relationale Datenmodellierung, Caching, Indizierung und sichere Datenspeicherung.", deliverables: ["PostgreSQL-Schema", "Redis-Caching-Layer", "Datenzugriffs-Pipeline"] },
        { id: "INTEGRATE", num: "06", title: "INTEGRATION", subtitle: "Drittanbieter-Konnektoren", desc: "Zahlungsabwicklung, CRM/ERP-Integrationen und asynchrone Webhooks.", deliverables: ["Zahlungs-Konnektoren", "CRM- & ERP-Sync", "Webhook-Handler"] },
        { id: "DEPLOY", num: "07", title: "DEPLOYMENT", subtitle: "Cloud-Deployment & CI/CD", desc: "Containerisierung, automatisierte CI/CD-Pipelines und Cloud-Produktionsbetrieb.", deliverables: ["Cloud-Produktions-Setup", "Automatisierte CI/CD-Pipeline", "Umgebungskonfiguration"] },
        { id: "IMPROVE", num: "08", title: "OPTIMIERUNG", subtitle: "Performance-Telemetrie", desc: "Monitoring, Fehlerprotokollierung, Performance-Tuning und Weiterentwicklung.", deliverables: ["Real-User-Analytics", "Sicherheits- & Systemlogs", "Feature-Roadmap"] },
      ],
    },
    pillars: [
      { title: "Performance", desc: "Schnelles Client-/Server-Rendering, Asset-Optimierung, Code-Splitting und Core Web Vitals." },
      { title: "Barrierefreiheit", desc: "Oberflächen für alle Bildschirmgrößen, Touch-Eingaben und Hilfstechnologien." },
      { title: "Zuverlässigkeit", desc: "Saubere Architektur, automatisierte Tests, Monitoring und kontrollierte Releases." },
      { title: "Sicherheit", desc: "Authentifizierung, rollenbasierte Rechte, Verschlüsselung und Eingabevalidierung." },
    ],
    engagement: {
      badge: "ZUSAMMENARBEIT",
      heading: "Flexible Liefermodelle",
      description: "Vom vollständigen Produktaufbau über Modernisierung bis hin zu dedizierten Entwickler-Squads.",
      models: [
        { title: "PRODUKTAUFBAU", subtitle: "Neue Produktentwicklung", description: "Für Organisationen, die ein neues digitales Produkt von der Idee bis zum Launch entwickeln.", bestFor: ["Neue Webplattformen", "Individuelle SaaS-Apps", "Kundenportale"] },
        { title: "PRODUKTTRANSFORMATION", subtitle: "Anwendungsmodernisierung", description: "Für Refactoring, Aktualisierung und Modernisierung bestehender Legacy-Plattformen.", bestFor: ["Legacy-Refactoring", "UX/UI-Modernisierung", "Performance-Tuning"] },
        { title: "ERWEITERTES TEAM", subtitle: "Dedizierte Entwickler-Squads", description: "Für Teams, die zusätzliche Entwicklungskapazität zur schnelleren Lieferung benötigen.", bestFor: ["Dedizierte Full-Stack-Teams", "Backlog-Umsetzung", "Technischer Support"] },
      ],
    },
    insights: { badge: "PRODUKT-INSIGHTS", heading: "Web-Engineering- & SaaS-Insights", exploreAll: "Alle Insights ansehen", readArticle: "Artikel lesen" },
    ceoContext: "Seine Perspektive prägt Softwarearchitekturen für nachhaltiges Wachstum.",
    faq: {
      badge: "FRAGEN & ANTWORTEN",
      heading: "Häufig gestellte Fragen",
      items: [
        { q: "Welche Webanwendungen entwickelt Arav Innovations?", a: "Wir entwickeln maßgeschneiderte SaaS-Plattformen, Unternehmensportale, Dashboards, Content-Systeme und API-gestützte Software." },
        { q: "Können Sie eine bestehende Anwendung verbessern?", a: "Ja. Wir modernisieren Anwendungen durch UX/UI-Refactoring, Frontend-Upgrades, API-Integration und Cloud-Migration." },
        { q: "Entwickeln Sie sowohl Frontend als auch Backend?", a: "Ja. Wir decken React/Next.js-Frontends, Serverlogik, Datenbanken, APIs und Cloud-Deployments ab." },
        { q: "Können Sie Drittsysteme integrieren?", a: "Ja. Wir verbinden CRM-, Zahlungs-, ERP-Systeme, OAuth/SSO und REST/GraphQL-APIs." },
        { q: "Bieten Sie laufenden Support nach dem Launch?", a: "Ja. Wir bieten Optimierung, Weiterentwicklung, Monitoring und dedizierte Engineering-Teams." },
      ],
    },
    ecosystem: {
      eyebrow: "ARAV SERVICE-ÖKOSYSTEM",
      heading: "Vernetzte Enterprise-Services",
      services: [
        { name: "IT-Strategie & Implementierung", href: "/services/it-strategy-implementation" },
        { name: "Digitales Marketing & Marke", href: "/services/digital-marketing-brand-development" },
        { name: "Risiko, Compliance & Governance", href: "/services/risk-compliance-governance" },
        { name: "Audit & Verbesserung", href: "/services/audit-improvement" },
        { name: "Schulung & Personalverstärkung", href: "/services/training-staff-augmentation" },
        { name: "SEO-Services", href: "/services/seo-services" },
        { name: "KI-Portfolio", href: "/services/ai-portfolio" },
      ],
    },
    finalCta: {
      badge: "DIGITALES PRODUKT MIT ARAV BAUEN",
      heading: "Machen Sie Ihre Produktarchitektur Realität",
      description: "Besprechen Sie Ihre Anforderungen, Ihren Tech-Stack und Ihre Roadmap mit unseren Engineering-Leads.",
      primaryBtn: "Mein Produkt bauen",
      secondaryBtn: "Services entdecken",
      trustItems: ["100 % Quellcode- & IP-Eigentum", "Full-Stack-Engineering & CI/CD-Pipelines", "Strategie- & Engineering-Teams in Gurgaon & Dubai"],
    },
  },
  fr: {
    hero: {
      ctaPrimary: "Créer mon produit digital",
      ctaSecondary: "Explorer nos expertises",
      imageAlt: "Stratégie de développement web et applicatif",
      keywordTags: ["Stratégie produit", "Design UX/UI", "Ingénierie Full-Stack", "APIs REST & GraphQL", "Multi-Cloud", "Performance & Scalabilité"],
    },
    visualBreak: {
      imageAlt: "Architecture web Arav Innovations",
      badge: "INGÉNIERIE DE PRODUITS DIGITAUX",
      heading: "Du parcours utilisateur à l'application métier critique",
      description: "Votre produit digital est le socle opérationnel utilisé par vos clients et vos équipes. Nous unifions frontend, microservices backend, bases de données et pipelines de déploiement.",
      experienceAreas: [
        { num: "01", title: "Expérience utilisateur", subtitle: "Interfaces intuitives", description: "Interfaces conçues pour l'accessibilité, la navigation fluide et la conversion." },
        { num: "02", title: "Ingénierie", subtitle: "Architecture Full-Stack", description: "Composants frontend fiables, services backend, API et schémas de données." },
        { num: "03", title: "Évolution", subtitle: "Infrastructure évolutive", description: "Code propre pensé pour le monitoring, les mises à jour automatisées et la croissance." },
      ],
    },
    capabilities: {
      badge: "PÉRIMÈTRE D'INGÉNIERIE",
      heading: "Capacités d'ingénierie produit",
      description: "Développement de bout en bout pour plateformes web, SaaS multi-tenant, apps mobiles et intégrations.",
      items: [
        { num: "01", title: "Plateformes web et portails d'entreprise", description: "Plateformes conçues pour la rapidité, le SEO technique et la rétention.", techLayer: "Frontend et plateformes de contenu" },
        { num: "02", title: "Logiciels sur mesure et SaaS", description: "Applications métier, SaaS multi-tenant, portails internes et automatisations.", techLayer: "Applications Full-Stack & SaaS" },
        { num: "03", title: "Développement d'applications mobiles", description: "Apps iOS et Android fluides, mode hors ligne et synchronisation fiable.", techLayer: "Écosystème iOS & Android" },
        { num: "04", title: "Intégration API et systèmes", description: "Connexion sécurisée d'applications, bases de données, CRM/ERP et paiements.", techLayer: "Passerelles REST & GraphQL" },
      ],
    },
    architectureFlow: {
      badge: "ARCHITECTURE CONNECTÉE",
      heading: "Cycle d'architecture produit en 8 étapes",
      description: "Sélectionnez une étape pour explorer comment découverte, design, frontend, logique, données, intégrations et déploiement s'articulent.",
      stageLabel: "ÉTAPE",
      deliverablesLabel: "Livrables clés :",
      stages: [
        { id: "DISCOVER", num: "01", title: "DÉCOUVERTE", subtitle: "Stratégie et cadrage", desc: "Objectifs métier, profils utilisateurs, flux et exigences fonctionnelles.", deliverables: ["Spécification produit", "Cartographie des flux", "Blueprint d'architecture"] },
        { id: "DESIGN", num: "02", title: "DESIGN", subtitle: "Architecture d'information & UX", desc: "Parcours utilisateurs, wireframes, prototypes et design system.", deliverables: ["Design system", "Wireframes haute fidélité", "Guide d'accessibilité"] },
        { id: "EXPERIENCE", num: "03", title: "EXPÉRIENCE", subtitle: "Ingénierie frontend", desc: "Interfaces responsives, micro-interactions, gestion d'état et rapidité.", deliverables: ["Bibliothèque React / Next.js", "Moteur responsive", "Gestion d'état client"] },
        { id: "APPLICATION", num: "04", title: "APPLICATION", subtitle: "Logique métier et services", desc: "Services backend, routes API, authentification et gestion d'erreurs.", deliverables: ["Routes API", "Contrôleurs OAuth & RBAC", "Services métier"] },
        { id: "DATA", num: "05", title: "DONNÉES", subtitle: "Bases de données et stockage", desc: "Modélisation relationnelle, cache mémoire, indexation et stockage sécurisé.", deliverables: ["Schéma PostgreSQL", "Couche cache Redis", "Pipeline d'accès aux données"] },
        { id: "INTEGRATE", num: "06", title: "INTÉGRATION", subtitle: "Connecteurs tiers", desc: "Paiements, CRM, ERP et webhooks asynchrones.", deliverables: ["Connecteurs de paiement", "Synchronisation CRM & ERP", "Gestionnaire de webhooks"] },
        { id: "DEPLOY", num: "07", title: "DÉPLOIEMENT", subtitle: "Cloud et CI/CD", desc: "Conteneurisation, pipelines CI/CD automatisés et production cloud.", deliverables: ["Infrastructure cloud", "Pipeline CI/CD", "Configuration d'environnement"] },
        { id: "IMPROVE", num: "08", title: "AMÉLIORATION", subtitle: "Télémétrie et performance", desc: "Monitoring, journaux d'erreurs, optimisation et itérations produit.", deliverables: ["Analytics utilisateurs réels", "Logs sécurité et santé", "Feuille de route"] },
      ],
    },
    pillars: [
      { title: "Performance", desc: "Rendu rapide, optimisation des médias, code-splitting et Core Web Vitals." },
      { title: "Accessibilité", desc: "Interfaces utilisables sur tous les écrans et technologies d'assistance." },
      { title: "Fiabilité", desc: "Architecture propre, validation automatisée, monitoring et mises en production maîtrisées." },
      { title: "Sécurité", desc: "Authentification, RBAC, chiffrement et validation stricte des entrées." },
    ],
    engagement: {
      badge: "MODÈLES D'ENGAGEMENT",
      heading: "Modèles de livraison flexibles",
      description: "De la création complète de produit à la modernisation ou aux équipes dédiées.",
      models: [
        { title: "CRÉATION PRODUIT", subtitle: "Nouvelle ingénierie produit", description: "Pour concevoir et lancer un nouveau produit digital de bout en bout.", bestFor: ["Nouvelles plateformes web", "Applications SaaS", "Portails clients"] },
        { title: "TRANSFORMATION", subtitle: "Modernisation applicative", description: "Pour refondre et moderniser des applications existantes.", bestFor: ["Refonte legacy", "Modernisation UX/UI", "Optimisation"] },
        { title: "ÉQUIPE ÉTENDUE", subtitle: "Squads dédiées", description: "Pour accélérer la livraison grâce à des développeurs dédiés.", bestFor: ["Squads Full-Stack", "Exécution backlog", "Support technique"] },
      ],
    },
    insights: { badge: "INSIGHTS PRODUIT", heading: "Insights ingénierie web & SaaS", exploreAll: "Voir tous les articles", readArticle: "Lire l'article" },
    ceoContext: "Sa vision façonne une architecture logicielle durable et évolutive.",
    faq: {
      badge: "QUESTIONS & RÉPONSES",
      heading: "Questions fréquentes",
      items: [
        { q: "Quels types d'applications web crée Arav Innovations ?", a: "Nous développons des plateformes SaaS, portails d'entreprise, tableaux de bord, CMS et logiciels pilotés par API." },
        { q: "Pouvez-vous améliorer une application existante ?", a: "Oui. Nous modernisons l'existant via refonte UX/UI, mise à niveau frontend, intégration API et migration cloud." },
        { q: "Développez-vous le frontend et le backend ?", a: "Oui. Nous couvrons React/Next.js, logique serveur, bases de données, API et déploiement cloud." },
        { q: "Intégrez-vous des systèmes tiers ?", a: "Oui. Nous connectons CRM, paiements, ERP, OAuth/SSO et API REST/GraphQL." },
        { q: "Proposez-vous un support après lancement ?", a: "Oui. Optimisation continue, évolutions fonctionnelles, monitoring et équipes dédiées." },
      ],
    },
    ecosystem: {
      eyebrow: "ÉCOSYSTÈME DE SERVICES ARAV",
      heading: "Services entreprise connectés",
      services: [
        { name: "Stratégie IT & mise en œuvre", href: "/services/it-strategy-implementation" },
        { name: "Marketing digital & marque", href: "/services/digital-marketing-brand-development" },
        { name: "Risque, conformité & gouvernance", href: "/services/risk-compliance-governance" },
        { name: "Audit & amélioration", href: "/services/audit-improvement" },
        { name: "Formation & renfort d'équipe", href: "/services/training-staff-augmentation" },
        { name: "Services SEO", href: "/services/seo-services" },
        { name: "Portefeuille IA", href: "/services/ai-portfolio" },
      ],
    },
    finalCta: {
      badge: "CRÉEZ VOTRE PRODUIT AVEC ARAV",
      heading: "Transformez votre architecture en réalité",
      description: "Échangez avec nos responsables techniques sur vos besoins, votre stack et votre feuille de route.",
      primaryBtn: "Créer mon produit",
      secondaryBtn: "Explorer les services",
      trustItems: ["100 % propriété du code source et de la PI", "Ingénierie Full-Stack & CI/CD", "Équipes à Gurgaon et Dubaï"],
    },
  },
  es: {
    hero: {
      ctaPrimary: "Construir producto digital",
      ctaSecondary: "Explorar capacidades",
      imageAlt: "Estrategia de desarrollo web y de aplicaciones",
      keywordTags: ["Estrategia de producto", "Diseño UX/UI", "Ingeniería Full-Stack", "APIs REST y GraphQL", "Multi-Cloud", "Rendimiento y escala"],
    },
    visualBreak: {
      imageAlt: "Arquitectura de aplicaciones web de Arav Innovations",
      badge: "INGENIERÍA DE PRODUCTO DIGITAL",
      heading: "Del recorrido del usuario a una aplicación crítica para el negocio",
      description: "Tu producto digital es la base operativa que usan tus clientes y tu equipo. Unificamos frontend, microservicios backend, bases de datos y despliegue en un solo ciclo.",
      experienceAreas: [
        { num: "01", title: "Experiencia de usuario", subtitle: "Interfaces intuitivas", description: "Interfaces diseñadas para accesibilidad, navegación adaptable y flujos sin fricción." },
        { num: "02", title: "Ingeniería", subtitle: "Arquitectura Full-Stack", description: "Componentes frontend fiables, servicios backend, integraciones API y bases de datos." },
        { num: "03", title: "Evolución", subtitle: "Infraestructura escalable", description: "Código limpio preparado para monitoreo continuo, actualizaciones y crecimiento." },
      ],
    },
    capabilities: {
      badge: "ALCANCE DE INGENIERÍA",
      heading: "Capacidades de ingeniería de producto",
      description: "Desarrollo integral para plataformas web, productos SaaS multi-tenant, apps móviles e integraciones.",
      items: [
        { num: "01", title: "Plataformas web y portales corporativos", description: "Plataformas pensadas para carga rápida, SEO técnico y retención.", techLayer: "Frontend y plataformas de contenido" },
        { num: "02", title: "Software a medida y aplicaciones SaaS", description: "Aplicaciones personalizadas, SaaS multi-tenant, portales internos y automatización.", techLayer: "Aplicación Full-Stack y SaaS" },
        { num: "03", title: "Desarrollo de aplicaciones móviles", description: "Apps iOS y Android con flujos claros, soporte offline y sincronización fiable.", techLayer: "Ecosistema iOS y Android" },
        { num: "04", title: "Integración de APIs y sistemas", description: "Conecta aplicaciones, bases de datos, CRM/ERP y pagos mediante APIs seguras.", techLayer: "Gateways REST y GraphQL" },
      ],
    },
    architectureFlow: {
      badge: "ARQUITECTURA CONECTADA",
      heading: "Ciclo de arquitectura de producto en 8 etapas",
      description: "Selecciona cualquier etapa para explorar cómo se conectan descubrimiento, diseño, frontend, lógica, datos, integraciones y despliegue.",
      stageLabel: "ETAPA",
      deliverablesLabel: "Entregables clave:",
      stages: [
        { id: "DISCOVER", num: "01", title: "DESCUBRIR", subtitle: "Estrategia y alcance", desc: "Objetivos de negocio, perfiles de usuario, flujos y requisitos funcionales.", deliverables: ["Especificación de visión", "Mapa de requisitos", "Blueprint de arquitectura"] },
        { id: "DESIGN", num: "02", title: "DISEÑAR", subtitle: "Arquitectura de información y UX", desc: "Mapas de usuario, wireframes, prototipos y sistemas de componentes.", deliverables: ["Sistema de diseño", "Wireframes de alta fidelidad", "Guías de accesibilidad"] },
        { id: "EXPERIENCE", num: "03", title: "EXPERIENCIA", subtitle: "Ingeniería frontend", desc: "Interfaces responsivas, micro-interacciones, estado y velocidad.", deliverables: ["Librería React / Next.js", "Motor responsivo", "Estado del cliente"] },
        { id: "APPLICATION", num: "04", title: "APLICACIÓN", subtitle: "Lógica de negocio y servicios", desc: "Servicios backend, rutas API, autenticación y manejo de errores.", deliverables: ["Rutas API", "Controladores OAuth y RBAC", "Servicios principales"] },
        { id: "DATA", num: "05", title: "DATOS", subtitle: "Bases de datos y almacenamiento", desc: "Modelado relacional, caché en memoria, indexación y almacenamiento seguro.", deliverables: ["Esquema PostgreSQL", "Capa caché Redis", "Pipeline de datos"] },
        { id: "INTEGRATE", num: "06", title: "INTEGRAR", subtitle: "Conectores de terceros", desc: "Pagos, integraciones CRM, ERP y webhooks asíncronos.", deliverables: ["Conectores de pago", "Sincronización CRM y ERP", "Gestor de webhooks"] },
        { id: "DEPLOY", num: "07", title: "DESPLEGAR", subtitle: "Despliegue cloud y CI/CD", desc: "Contenedores, pipelines CI/CD automatizados e infraestructura cloud.", deliverables: ["Configuración cloud", "Pipeline CI/CD", "Configuración de entornos"] },
        { id: "IMPROVE", num: "08", title: "MEJORAR", subtitle: "Telemetría de rendimiento", desc: "Monitoreo, registros de errores, optimización e iteraciones.", deliverables: ["Analítica de usuarios reales", "Logs de seguridad", "Hoja de ruta"] },
      ],
    },
    pillars: [
      { title: "Rendimiento", desc: "Renderizado rápido, optimización de recursos, code-splitting y Core Web Vitals." },
      { title: "Accesibilidad", desc: "Interfaces utilizables en cualquier pantalla y tecnología de asistencia." },
      { title: "Fiabilidad", desc: "Arquitectura limpia, validación automática, monitoreo y lanzamientos controlados." },
      { title: "Seguridad", desc: "Autenticación, control de acceso por roles, cifrado y validación de entradas." },
    ],
    engagement: {
      badge: "MODELOS DE COLABORACIÓN",
      heading: "Modelos flexibles de entrega",
      description: "Desde creación integral de producto hasta modernización o equipos dedicados.",
      models: [
        { title: "CONSTRUCCIÓN", subtitle: "Nuevo producto digital", description: "Para organizaciones que lanzan un producto desde el alcance inicial hasta la salida.", bestFor: ["Nuevas plataformas web", "Apps SaaS a medida", "Portales de clientes"] },
        { title: "TRANSFORMACIÓN", subtitle: "Modernización de apps", description: "Para refactorizar y modernizar plataformas existentes o heredadas.", bestFor: ["Refactorización legacy", "Modernización UX/UI", "Optimización"] },
        { title: "EQUIPO EXTENDIDO", subtitle: "Squads dedicados", description: "Para equipos que necesitan capacidad técnica dedicada para acelerar entregas.", bestFor: ["Squads Full-Stack", "Ejecución de backlog", "Soporte técnico"] },
      ],
    },
    insights: { badge: "INSIGHTS DE PRODUCTO", heading: "Insights de ingeniería web y SaaS", exploreAll: "Ver todos los artículos", readArticle: "Leer artículo" },
    ceoContext: "Su perspectiva da forma a arquitecturas de software pensadas para el crecimiento a largo plazo.",
    faq: {
      badge: "PREGUNTAS Y RESPUESTAS",
      heading: "Preguntas frecuentes",
      items: [
        { q: "¿Qué tipos de aplicaciones web desarrolla Arav Innovations?", a: "Creamos plataformas SaaS, portales corporativos, paneles internos, sistemas de contenido y software basado en APIs." },
        { q: "¿Pueden mejorar una aplicación existente?", a: "Sí. Modernizamos aplicaciones mediante refactorización UX/UI, mejoras frontend, APIs y migración cloud." },
        { q: "¿Desarrollan frontend y backend?", a: "Sí. Cubrimos React/Next.js, lógica de servidor, bases de datos, APIs y despliegue cloud." },
        { q: "¿Pueden integrar sistemas de terceros?", a: "Sí. Integramos CRM, pasarelas de pago, ERP, OAuth/SSO y APIs REST/GraphQL." },
        { q: "¿Ofrecen soporte tras el lanzamiento?", a: "Sí. Optimización continua, nuevas funciones, monitoreo y squads dedicados." },
      ],
    },
    ecosystem: {
      eyebrow: "ECOSISTEMA DE SERVICIOS ARAV",
      heading: "Servicios empresariales conectados",
      services: [
        { name: "Estrategia TI e implementación", href: "/services/it-strategy-implementation" },
        { name: "Marketing digital y marca", href: "/services/digital-marketing-brand-development" },
        { name: "Riesgo, cumplimiento y gobernanza", href: "/services/risk-compliance-governance" },
        { name: "Auditoría y mejora", href: "/services/audit-improvement" },
        { name: "Formación y aumento de personal", href: "/services/training-staff-augmentation" },
        { name: "Servicios SEO", href: "/services/seo-services" },
        { name: "Portafolio de IA", href: "/services/ai-portfolio" },
      ],
    },
    finalCta: {
      badge: "CONSTRUYE TU PRODUCTO CON ARAV",
      heading: "Convierte tu arquitectura en realidad",
      description: "Habla con nuestros líderes de ingeniería sobre tus requisitos, stack y hoja de ruta.",
      primaryBtn: "Construir mi producto",
      secondaryBtn: "Explorar servicios",
      trustItems: ["100 % propiedad del código fuente y PI", "Ingeniería Full-Stack y CI/CD", "Equipos en Gurgaon y Dubái"],
    },
  },
};

export function getWebDevPageCopy(locale: string): WebDevPageCopy {
  if (locale in WEB_DEV_COPY) {
    return WEB_DEV_COPY[locale as SupportedLocale];
  }
  return WEB_DEV_EN;
}
