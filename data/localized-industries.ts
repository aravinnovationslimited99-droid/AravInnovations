import type { SupportedLocale } from "@/lib/i18n/config";
import { industriesData, type IndustrySolution } from "./industries";

type IndustryLocaleOverride = {
  name: string;
  description: string;
  aravApproach: string;
  expectedOutcome: string;
  ctaText: string;
  challenges: string[];
  capabilities: string[];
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
      challenges: [
        "नियामक अनुपालन दबाव (DPDP, SOC-2, ISO27001)",
        "उच्च लेनदेन विलंबता और लीगेसी कोर बैंकिंग बाधाएं",
        "मल्टी-क्लाउड एकीकरण में डेटा सुरक्षा कमजोरियां",
        "कठोर ग्राहक ऑनबोर्डिंग और धीमे KYC सत्यापन प्रवाह",
      ],
      capabilities: [
        "जोखिम, अनुपालन और गवर्नेंस (GRC)",
        "वेब और कस्टम एप्लिकेशन इंजीनियरिंग",
        "IT रणनीति और क्लाउड आर्किटेक्चर",
        "सिस्टम स्वास्थ्य और सुरक्षा ऑडिट",
      ],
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
      challenges: [
        "उच्च ग्राहक अधिग्रहण लागत (CAC) और कमजोर ऑर्गेनिक खोज",
        "फीचर रिलीज़ में बाधा डालने वाला लीगेसी कोडबेस टेक डेट",
        "निर्णयकर्ताओं के लिए संरचित B2B मार्केटिंग फ़नल की कमी",
        "विशेषज्ञ टेक स्टैक के लिए इंजीनियरिंग टीमों का विस्तार करने में कठिनाई",
      ],
      capabilities: [
        "वेब और एप्लिकेशन इंजीनियरिंग",
        "SEO और जनरेटिव इंजन डिस्कवरी",
        "डिजिटल मार्केटिंग और ब्रांड अथॉरिटी",
        "प्रशिक्षण और स्टाफ ऑग्मेंटेशन",
      ],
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
      challenges: [
        "सख्त डेटा गोपनीयता नियम (HIPAA, DPDP, DHA/DOH UAE)",
        "खंडित इलेक्ट्रॉनिक हेल्थ रिकॉर्ड (EHR) सिस्टम",
        "रोगी शेड्यूलिंग और परामर्श के लिए खराब मोबाइल अनुभव",
        "इमेजिंग डेटा के लिए अनऑप्टिमाइज़्ड क्लाउड इन्फ्रास्ट्रक्चर लागत",
      ],
      capabilities: [
        "जोखिम, अनुपालन और गवर्नेंस",
        "वेब और एप्लिकेशन इंजीनियरिंग",
        "ऑडिट और FinOps सुधार",
        "प्रशिक्षण और स्टाफ ऑग्मेंटेशन",
      ],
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
      challenges: [
        "एंटरप्राइज़ ग्राहकों को आकर्षित न कर पाने वाली सामान्य ब्रांड छवि",
        "मैनुअल क्लाइंट ऑनबोर्डिंग और प्रस्ताव वर्कफ़्लो",
        "उच्च-मूल्य वाले क्षेत्रों के लिए Google सर्च पर कम दृश्यता",
        "असंबद्ध CRM और सेल्स पाइपलाइन डेटा",
      ],
      capabilities: [
        "डिजिटल मार्केटिंग और ब्रांड अथॉरिटी",
        "SEO और जनरेटिव डिस्कवरी",
        "वेब और कस्टम एप्लिकेशन इंजीनियरिंग",
        "IT रणनीति और कार्यान्वयन",
      ],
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
      challenges: [
        "धीमी मोबाइल लोडिंग स्पीड जिससे कार्ट अबैंडनमेंट बढ़ता है",
        "सेल के दौरान अप्रत्याशित ट्रैफ़िक उछाल से सर्वर डाउनटाइम",
        "अस्पष्ट मल्टी-चैनल एट्रिब्यूशन के साथ उच्च विज्ञापन खर्च",
        "मैनुअल मल्टी-वेयरहाउस इन्वेंट्री अपडेट",
      ],
      capabilities: [
        "वेब और एप्लिकेशन इंजीनियरिंग",
        "डिजिटल मार्केटिंग और ब्रांड विकास",
        "SEO और जनरेटिव डिस्कवरी",
        "ऑडिट और परफॉरमेंस सुधार",
      ],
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
      challenges: [
        "लाइव कक्षाओं के दौरान उच्च वीडियो स्ट्रीमिंग विलंबता",
        "असंरचित कंटेंट के कारण कम ऑर्गेनिक नामांकन ट्रैफ़िक",
        "जटिल छात्र प्रमाणन और मूल्यांकन प्रबंधन",
        "डिजिटल मीडिया स्टोरेज के लिए बढ़ती क्लाउड लागत",
      ],
      capabilities: [
        "वेब और कस्टम एप्लिकेशन इंजीनियरिंग",
        "SEO और जनरेटिव डिस्कवरी",
        "ऑडिट और FinOps सुधार",
        "प्रशिक्षण और स्टाफ ऑग्मेंटेशन",
      ],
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
      challenges: [
        "आधुनिक टूल्स से अलग-थलग लीगेसी ऑन-प्रिमाइसेस सॉफ़्टवेयर",
        "शॉप-फ़्लोर ऑपरेशनल मेट्रिक्स की रियल-टाइम दृश्यता की कमी",
        "कनेक्टेड औद्योगिक उपकरणों में बढ़े साइबर सुरक्षा जोखिम",
        "विशेषज्ञ सॉफ़्टवेयर इंजीनियरों की भर्ती में कठिनाई",
      ],
      capabilities: [
        "IT रणनीति और कार्यान्वयन",
        "जोखिम, अनुपालन और गवर्नेंस",
        "वेब और एप्लिकेशन इंजीनियरिंग",
        "प्रशिक्षण और स्टाफ ऑग्मेंटेशन",
      ],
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
      challenges: [
        "धीमे प्रॉपर्टी सर्च फ़िल्टर और भारी इमेज वाले पेज",
        "अयोग्य लीड से भरी सेल्स एजेंट पाइपलाइन",
        "क्षेत्रीय प्रॉपर्टी MLS पोर्टल्स में खंडित लिस्टिंग डेटा",
        "प्रीमियम वाणिज्यिक और आवासीय कीवर्ड पर कमजोर सर्च विज़िबिलिटी",
      ],
      capabilities: [
        "वेब और एप्लिकेशन इंजीनियरिंग",
        "SEO और जनरेटिव डिस्कवरी",
        "डिजिटल मार्केटिंग और ब्रांड अथॉरिटी",
        "AI और पोर्टफोलियो समाधान",
      ],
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
      challenges: [
        "मल्टी-वेंडर कैरियर मार्गों पर अविश्वसनीय ट्रैकिंग अपडेट",
        "मैनुअल ऑर्डर डिस्पैचिंग से ऑपरेशनल बाधाएं",
        "पुराने डेटाबेस क्वेरी के कारण महंगा क्लाउड इन्फ्रास्ट्रक्चर",
        "ऑनलाइन उच्च-मूल्य B2B फ़्रेट अनुबंध प्राप्त करने में कठिनाई",
      ],
      capabilities: [
        "IT रणनीति और क्लाउड आधुनिकीकरण",
        "वेब और कस्टम एप्लिकेशन इंजीनियरिंग",
        "ऑडिट और FinOps सुधार",
        "डिजिटल मार्केटिंग और ब्रांड अथॉरिटी",
      ],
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
      challenges: [
        "फ़ंडिंग माइलस्टोन से पहले उत्पाद लॉन्च करने की तंग समय-सीमा",
        "प्रारंभिक टेक डेट पैदा करने वाले अस्पष्ट आर्किटेक्चर विकल्प",
        "प्रतिस्पर्धी बाजारों में वरिष्ठ इंजीनियरों की उच्च भर्ती लागत",
        "सुरक्षा और प्रारंभिक नियामक तत्परता पर ध्यान की कमी",
      ],
      capabilities: [
        "वेब और एप्लिकेशन इंजीनियरिंग",
        "IT रणनीति और कार्यान्वयन",
        "प्रशिक्षण और स्टाफ ऑग्मेंटेशन",
        "AI और पोर्टफोलियो समाधान",
      ],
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
      challenges: [
        "ضغوط الامتثال التنظيمي (DPDP وSOC-2 وISO27001)",
        "ارتفاع زمن المعاملات واختناقات الأنظمة المصرفية القديمة",
        "ثغرات أمن البيانات في التكاملات متعددة السحابات",
        "صعوبة تسجيل العملاء وبطء التحقق من الهوية KYC",
      ],
      capabilities: [
        "المخاطر والامتثال والحوكمة (GRC)",
        "هندسة الويب والتطبيقات المخصصة",
        "استراتيجية تقنية المعلومات وبنية السحابة",
        "تدقيق صحة النظام والأمان",
      ],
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
      challenges: [
        "ارتفاع تكلفة اكتساب العملاء (CAC) وضعف الاكتشاف العضوي",
        "الديون التقنية في الأكواد القديمة التي تعيق إطلاق الميزات",
        "غياب قمع تسويق B2B منظم لصناع القرار",
        "صعوبة توسيع الفرق الهندسية للتقنيات المتخصصة",
      ],
      capabilities: [
        "هندسة الويب والتطبيقات",
        "SEO واكتشاف المحركات التوليدية",
        "التسويق الرقمي ومكانة العلامة",
        "التدريب ودعم الكوادر",
      ],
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
      challenges: [
        "لوائح صارمة لخصوصية البيانات (HIPAA وDPDP وDHA/DOH UAE)",
        "تجزؤ أنظمة السجلات الصحية الإلكترونية (EHR)",
        "ضعف تجربة الجوال لحجز المواعيد والاستشارات",
        "ارتفاع تكاليف السحابة لتخزين بيانات التصوير الطبي",
      ],
      capabilities: [
        "المخاطر والامتثال والحوكمة",
        "هندسة الويب والتطبيقات",
        "التدقيق وتحسين FinOps",
        "التدريب ودعم الكوادر",
      ],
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
      challenges: [
        "صورة علامة تجارية عامة لا تجذب عملاء المؤسسات",
        "عمليات يدوية لاستقبال العملاء وإعداد العروض",
        "ضعف الظهور في بحث Google للمجالات عالية القيمة",
        "تشتت بيانات CRM وقنوات المبيعات",
      ],
      capabilities: [
        "التسويق الرقمي ومكانة العلامة",
        "SEO والاكتشاف التوليدي",
        "هندسة الويب والتطبيقات المخصصة",
        "استراتيجية تقنية المعلومات والتنفيذ",
      ],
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
      challenges: [
        "بطء التحميل على الجوال مما يؤدي إلى التخلي عن السلة",
        "انقطاع الخوادم خلال ارتفاعات الزيارات المفاجئة",
        "ارتفاع الإنفاق الإعلاني مع غموض الإسناد متعدد القنوات",
        "تحديث المخزون يدوياً عبر عدة مستودعات",
      ],
      capabilities: [
        "هندسة الويب والتطبيقات",
        "التسويق الرقمي وتطوير العلامة",
        "SEO والاكتشاف التوليدي",
        "التدقيق وتحسين الأداء",
      ],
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
      challenges: [
        "تأخر بث الفيديو أثناء الدروس المباشرة المتزامنة",
        "انخفاض التسجيلات العضوية بسبب محتوى بحث غير منظم",
        "تعقيد إدارة شهادات الطلاب والتقييمات",
        "تزايد تكاليف السحابة لتخزين الوسائط الرقمية",
      ],
      capabilities: [
        "هندسة الويب والتطبيقات المخصصة",
        "SEO والاكتشاف التوليدي",
        "التدقيق وتحسين FinOps",
        "التدريب ودعم الكوادر",
      ],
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
      challenges: [
        "برامج محلية قديمة معزولة عن أدوات العمل الحديثة",
        "غياب الرؤية الفورية لمؤشرات التشغيل في المصنع",
        "تزايد مخاطر الأمن السيبراني للأجهزة الصناعية المتصلة",
        "صعوبة توظيف مهندسي برمجيات متخصصين",
      ],
      capabilities: [
        "استراتيجية تقنية المعلومات والتنفيذ",
        "المخاطر والامتثال والحوكمة",
        "هندسة الويب والتطبيقات",
        "التدريب ودعم الكوادر",
      ],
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
      challenges: [
        "بطء فلاتر البحث وصفحات العقارات الثقيلة بالصور",
        "عملاء غير مؤهلين يربكون فرق المبيعات",
        "تجزؤ بيانات القوائم عبر بوابات العقارات الإقليمية",
        "ضعف الظهور في نتائج البحث للكلمات العقارية المميزة",
      ],
      capabilities: [
        "هندسة الويب والتطبيقات",
        "SEO والاكتشاف التوليدي",
        "التسويق الرقمي ومكانة العلامة",
        "حلول الذكاء الاصطناعي والمحفظة",
      ],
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
      challenges: [
        "تحديثات تتبع غير موثوقة عبر مسارات الناقلين المتعددين",
        "إرسال الطلبات يدوياً مما يسبب اختناقات تشغيلية",
        "ارتفاع تكلفة السحابة بسبب استعلامات قواعد البيانات القديمة",
        "صعوبة كسب عقود شحن B2B عالية القيمة عبر الإنترنت",
      ],
      capabilities: [
        "استراتيجية تقنية المعلومات وتحديث السحابة",
        "هندسة الويب والتطبيقات المخصصة",
        "التدقيق وتحسين FinOps",
        "التسويق الرقمي ومكانة العلامة",
      ],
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
      challenges: [
        "مواعيد ضيقة لإطلاق المنتج قبل جولات التمويل",
        "خيارات معمارية غير واضحة تؤدي إلى ديون تقنية مبكرة",
        "ارتفاع تكلفة توظيف مهندسين كبار بدوام كامل",
        "قلة التركيز على الأمان والجاهزية التنظيمية المبكرة",
      ],
      capabilities: [
        "هندسة الويب والتطبيقات",
        "استراتيجية تقنية المعلومات والتنفيذ",
        "التدريب ودعم الكوادر",
        "حلول الذكاء الاصطناعي والمحفظة",
      ],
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
      challenges: [
        "Regulatorischer Compliance-Druck (DPDP, SOC-2, ISO27001)",
        "Hohe Transaktionslatenz und Legacy-Core-Banking-Engpässe",
        "Datensicherheitslücken in Multi-Cloud-Integrationen",
        "Starres Onboarding und langsame KYC-Verifizierungsprozesse",
      ],
      capabilities: [
        "Risiko, Compliance & Governance (GRC)",
        "Web- & kundenspezifische Anwendungsentwicklung",
        "IT-Strategie & Cloud-Architektur",
        "System- & Sicherheitsaudits",
      ],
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
      challenges: [
        "Hohe Kundenakquisekosten (CAC) und schwache organische Sichtbarkeit",
        "Technische Schulden im Legacy-Code verzögern Releases",
        "Fehlende strukturierte B2B-Funnels für Entscheider",
        "Schwierigkeiten beim Skalieren spezialisierter Entwicklerteams",
      ],
      capabilities: [
        "Web- & Anwendungsentwicklung",
        "SEO & Generative Engine Discovery",
        "Digitales Marketing & Markenautorität",
        "Schulung & Personalverstärkung",
      ],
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
      challenges: [
        "Strenge Datenschutzgesetze (HIPAA, DPDP, DHA/DOH UAE)",
        "Fragmentierte elektronische Patientenakten (EHR)",
        "Schwache mobile UX für Terminbuchung und Beratung",
        "Nicht optimierte Cloud-Kosten für Bilddaten",
      ],
      capabilities: [
        "Risiko, Compliance & Governance",
        "Web- & Anwendungsentwicklung",
        "Audit & FinOps-Optimierung",
        "Schulung & Personalverstärkung",
      ],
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
      challenges: [
        "Austauschbare Markenwahrnehmung für Unternehmenskunden",
        "Manuelles Kunden-Onboarding und Angebotsprozesse",
        "Geringe Google-Sichtbarkeit für hochwertige Fachbereiche",
        "Unverbundene CRM- und Vertriebspipeline-Daten",
      ],
      capabilities: [
        "Digitales Marketing & Markenautorität",
        "SEO & Generative Discovery",
        "Web- & kundenspezifische Anwendungsentwicklung",
        "IT-Strategie & Implementierung",
      ],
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
      challenges: [
        "Langsame mobile Ladezeiten führen zu Kaufabbrüchen",
        "Serverausfälle bei plötzlichen Traffic-Spitzen im Sale",
        "Hohe Werbeausgaben bei unklarer Attribution",
        "Manuelle Bestandsupdates über mehrere Lager",
      ],
      capabilities: [
        "Web- & Anwendungsentwicklung",
        "Digitales Marketing & Markenentwicklung",
        "SEO & Generative Discovery",
        "Audit & Performance-Verbesserung",
      ],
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
      challenges: [
        "Hohe Video-Latenz bei parallelen Live-Kursen",
        "Geringer organischer Anmeldetraffic durch fehlende Struktur",
        "Komplexe Zertifikats- und Prüfungsverwaltung",
        "Steigende Cloud-Kosten für digitale Medien",
      ],
      capabilities: [
        "Web- & kundenspezifische Anwendungsentwicklung",
        "SEO & Generative Discovery",
        "Audit & FinOps-Optimierung",
        "Schulung & Personalverstärkung",
      ],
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
      challenges: [
        "Isolierte On-Premises-Altsysteme ohne moderne Schnittstellen",
        "Fehlende Echtzeit-Transparenz in der Produktion",
        "Erhöhte Cyberrisiken bei vernetzten Industriegeräten",
        "Fachkräftemangel für spezialisierte Softwareentwicklung",
      ],
      capabilities: [
        "IT-Strategie & Implementierung",
        "Risiko, Compliance & Governance",
        "Web- & Anwendungsentwicklung",
        "Schulung & Personalverstärkung",
      ],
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
      challenges: [
        "Langsame Suchfilter und bildlastige Objektseiten",
        "Unqualifizierte Leads belasten Vertriebsteams",
        "Fragmentierte Daten über regionale Immobilienportale",
        "Schwache Sichtbarkeit für Premium-Immobilienkeywords",
      ],
      capabilities: [
        "Web- & Anwendungsentwicklung",
        "SEO & Generative Discovery",
        "Digitales Marketing & Markenautorität",
        "KI- & Portfolio-Lösungen",
      ],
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
      challenges: [
        "Unzuverlässige Tracking-Updates über mehrere Spediteure",
        "Manuelle Disposition verursacht Engpässe",
        "Zu teure Cloud-Systeme durch ineffiziente Abfragen",
        "Schwierige Online-Akquise hochwertiger B2B-Frachtverträge",
      ],
      capabilities: [
        "IT-Strategie & Cloud-Modernisierung",
        "Web- & kundenspezifische Anwendungsentwicklung",
        "Audit & FinOps-Optimierung",
        "Digitales Marketing & Markenautorität",
      ],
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
      challenges: [
        "Knappe Fristen vor Finanzierungs-Meilensteinen",
        "Unklare Architektur führt zu frühen technischen Schulden",
        "Hohe Kosten für Festanstellungen erfahrener Entwickler",
        "Zu wenig Fokus auf Sicherheit und Compliance-Readiness",
      ],
      capabilities: [
        "Web- & Anwendungsentwicklung",
        "IT-Strategie & Implementierung",
        "Schulung & Personalverstärkung",
        "KI- & Portfolio-Lösungen",
      ],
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
      challenges: [
        "Pression réglementaire (DPDP, SOC-2, ISO27001)",
        "Latence transactionnelle et limites des systèmes bancaires hérités",
        "Vulnérabilités de sécurité dans les intégrations multi-cloud",
        "Onboarding rigide et vérification KYC lente",
      ],
      capabilities: [
        "Risque, conformité et gouvernance (GRC)",
        "Développement web et applicatif sur mesure",
        "Stratégie IT et architecture cloud",
        "Audits système et sécurité",
      ],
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
      challenges: [
        "Coût d'acquisition client élevé (CAC) et faible visibilité organique",
        "Dette technique ralentissant les nouvelles fonctionnalités",
        "Absence de tunnels marketing B2B structurés",
        "Difficulté à recruter des profils techniques spécialisés",
      ],
      capabilities: [
        "Ingénierie web et applicative",
        "SEO et découverte générative",
        "Marketing digital et autorité de marque",
        "Formation et renfort d'équipe",
      ],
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
      challenges: [
        "Réglementations strictes (HIPAA, DPDP, DHA/DOH UAE)",
        "Systèmes de dossiers de santé électroniques fragmentés",
        "Expérience mobile limitée pour la prise de rendez-vous",
        "Coûts cloud élevés pour le stockage d'imagerie",
      ],
      capabilities: [
        "Risque, conformité et gouvernance",
        "Ingénierie web et applicative",
        "Audit et optimisation FinOps",
        "Formation et renfort d'équipe",
      ],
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
      challenges: [
        "Image de marque générique peu différenciante",
        "Onboarding client et propositions encore manuels",
        "Faible visibilité Google sur les expertises clés",
        "Données CRM et pipeline commercial déconnectées",
      ],
      capabilities: [
        "Marketing digital et autorité de marque",
        "SEO et découverte générative",
        "Développement web et applicatif sur mesure",
        "Stratégie IT et mise en œuvre",
      ],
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
      challenges: [
        "Chargement mobile lent entraînant des abandons de panier",
        "Pannes serveur lors des pics de trafic",
        "Dépenses publicitaires élevées sans attribution claire",
        "Mises à jour de stocks manuelles multi-entrepôts",
      ],
      capabilities: [
        "Ingénierie web et applicative",
        "Marketing digital et développement de marque",
        "SEO et découverte générative",
        "Audit et optimisation des performances",
      ],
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
      challenges: [
        "Latence vidéo élevée durant les cours en direct",
        "Faible trafic organique dû à un contenu non structuré",
        "Gestion complexe des certifications et évaluations",
        "Coûts cloud croissants pour les médias numériques",
      ],
      capabilities: [
        "Développement web et applicatif sur mesure",
        "SEO et découverte générative",
        "Audit et optimisation FinOps",
        "Formation et renfort d'équipe",
      ],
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
      challenges: [
        "Logiciels locaux hérités isolés des outils modernes",
        "Manque de visibilité temps réel sur la production",
        "Risques cyber accrus sur les équipements connectés",
        "Recrutement difficile d'ingénieurs spécialisés",
      ],
      capabilities: [
        "Stratégie IT et mise en œuvre",
        "Risque, conformité et gouvernance",
        "Ingénierie web et applicative",
        "Formation et renfort d'équipe",
      ],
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
      challenges: [
        "Filtres de recherche lents et pages chargées en images",
        "Leads non qualifiés encombrant les équipes commerciales",
        "Données d'annonces fragmentées entre portails",
        "Faible visibilité sur les mots-clés immobiliers premium",
      ],
      capabilities: [
        "Ingénierie web et applicative",
        "SEO et découverte générative",
        "Marketing digital et autorité de marque",
        "Solutions IA et portefeuille",
      ],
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
      challenges: [
        "Suivi peu fiable entre transporteurs multiples",
        "Dispatch manuel créant des goulots opérationnels",
        "Coûts cloud excessifs liés à d'anciennes requêtes",
        "Acquisition complexe de contrats B2B en ligne",
      ],
      capabilities: [
        "Stratégie IT et modernisation cloud",
        "Développement web et applicatif sur mesure",
        "Audit et optimisation FinOps",
        "Marketing digital et autorité de marque",
      ],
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
      challenges: [
        "Délais serrés avant les étapes de financement",
        "Choix d'architecture flous créant de la dette technique",
        "Coût élevé du recrutement senior à temps plein",
        "Manque de priorité sur la sécurité et la conformité",
      ],
      capabilities: [
        "Ingénierie web et applicative",
        "Stratégie IT et mise en œuvre",
        "Formation et renfort d'équipe",
        "Solutions IA et portefeuille",
      ],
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
      challenges: [
        "Presión regulatoria de cumplimiento (DPDP, SOC-2, ISO27001)",
        "Alta latencia en transacciones y sistemas bancarios heredados",
        "Vulnerabilidades de seguridad en integraciones multi-nube",
        "Onboarding rígido y verificación KYC lenta",
      ],
      capabilities: [
        "Riesgo, cumplimiento y gobernanza (GRC)",
        "Ingeniería web y de aplicaciones a medida",
        "Estrategia TI y arquitectura en la nube",
        "Auditorías de salud y seguridad del sistema",
      ],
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
      challenges: [
        "Alto coste de adquisición (CAC) y débil descubrimiento orgánico",
        "Deuda técnica que frena el lanzamiento de funciones",
        "Falta de embudos de marketing B2B estructurados",
        "Dificultad para escalar equipos de ingeniería especializados",
      ],
      capabilities: [
        "Ingeniería web y de aplicaciones",
        "SEO y descubrimiento en motores generativos",
        "Marketing digital y autoridad de marca",
        "Formación y aumento de personal",
      ],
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
      challenges: [
        "Normativas estrictas de privacidad (HIPAA, DPDP, DHA/DOH UAE)",
        "Sistemas fragmentados de historiales clínicos (EHR)",
        "Experiencia móvil deficiente para citas y consultas",
        "Costes cloud no optimizados para imágenes médicas",
      ],
      capabilities: [
        "Riesgo, cumplimiento y gobernanza",
        "Ingeniería web y de aplicaciones",
        "Auditoría y mejora FinOps",
        "Formación y aumento de personal",
      ],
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
      challenges: [
        "Percepción de marca genérica que no atrae grandes clientes",
        "Procesos manuales de incorporación y propuestas",
        "Baja visibilidad en Google para áreas clave",
        "Datos de CRM y ventas desconectados",
      ],
      capabilities: [
        "Marketing digital y autoridad de marca",
        "SEO y descubrimiento generativo",
        "Ingeniería web y de aplicaciones a medida",
        "Estrategia TI e implementación",
      ],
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
      challenges: [
        "Carga móvil lenta que aumenta el abandono del carrito",
        "Caídas del servidor ante picos inesperados de tráfico",
        "Alto gasto publicitario con atribución poco clara",
        "Actualizaciones manuales de inventario multi-almacén",
      ],
      capabilities: [
        "Ingeniería web y de aplicaciones",
        "Marketing digital y desarrollo de marca",
        "SEO y descubrimiento generativo",
        "Auditoría y mejora del rendimiento",
      ],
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
      challenges: [
        "Alta latencia de vídeo en clases en vivo simultáneas",
        "Bajo tráfico orgánico por contenido no estructurado",
        "Gestión compleja de certificaciones y evaluaciones",
        "Costes crecientes de almacenamiento multimedia en la nube",
      ],
      capabilities: [
        "Ingeniería web y de aplicaciones a medida",
        "SEO y descubrimiento generativo",
        "Auditoría y mejora FinOps",
        "Formación y aumento de personal",
      ],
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
      challenges: [
        "Software local heredado aislado de herramientas modernas",
        "Falta de visibilidad en tiempo real de métricas de planta",
        "Mayores riesgos de ciberseguridad en dispositivos conectados",
        "Dificultad para contratar ingenieros especializados",
      ],
      capabilities: [
        "Estrategia TI e implementación",
        "Riesgo, cumplimiento y gobernanza",
        "Ingeniería web y de aplicaciones",
        "Formación y aumento de personal",
      ],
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
      challenges: [
        "Filtros lentos y páginas pesadas en imágenes",
        "Leads no cualificados saturando a los agentes",
        "Datos fragmentados entre portales inmobiliarios",
        "Baja visibilidad en palabras clave de alto valor",
      ],
      capabilities: [
        "Ingeniería web y de aplicaciones",
        "SEO y descubrimiento generativo",
        "Marketing digital y autoridad de marca",
        "Soluciones de IA y portafolio",
      ],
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
      challenges: [
        "Actualizaciones poco fiables entre múltiples transportistas",
        "Despacho manual que genera cuellos de botella",
        "Infraestructura cloud costosa por consultas heredadas",
        "Dificultad para captar contratos B2B online",
      ],
      capabilities: [
        "Estrategia TI y modernización cloud",
        "Ingeniería web y de aplicaciones a medida",
        "Auditoría y mejora FinOps",
        "Marketing digital y autoridad de marca",
      ],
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
      challenges: [
        "Plazos ajustados antes de hitos de financiación",
        "Decisiones poco claras que generan deuda técnica temprana",
        "Alto coste de contratación de talento senior a tiempo completo",
        "Poco enfoque en seguridad y preparación regulatoria inicial",
      ],
      capabilities: [
        "Ingeniería web y de aplicaciones",
        "Estrategia TI e implementación",
        "Formación y aumento de personal",
        "Soluciones de IA y portafolio",
      ],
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
