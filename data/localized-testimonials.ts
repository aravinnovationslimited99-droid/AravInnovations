import type { SupportedLocale } from "@/lib/i18n/config";
import {
  testimonialsData,
  streamTestimonialsData,
  type Testimonial,
  type StreamTestimonial,
} from "./testimonials";

type QuoteMap = Partial<Record<Exclude<SupportedLocale, "en">, Record<string, string>>>;

/**
 * Localized testimonial quotes for all 12 core testimonials across hi, ar, de, fr, es.
 * Author names, company names, designations, and factual meaning are preserved verbatim.
 */
const TESTIMONIAL_QUOTES: QuoteMap = {
  hi: {
    "test-1":
      "Arav Innovations ने हमारे टेक्नोलॉजी रोडमैप को आवश्यक संरचना प्रदान की। उन्होंने सही आर्किटेक्चर और कार्यान्वयन दृष्टिकोण की सिफारिश करने से पहले हमारी व्यावसायिक प्राथमिकताओं को समझा। जटिल तकनीकी निर्णयों को व्यावहारिक व्यावसायिक परिणामों में बदलने की उनकी क्षमता विशेष रूप से उल्लेखनीय रही।",
    "test-2":
      "Arav Innovations ने हमारी डिजिटल ट्रांसफ़ॉर्मेशन पहलों में अधिक स्पष्टता लाने में मदद की। उनकी टीम ने हमारी तकनीकी आवश्यकताओं और व्यावसायिक उद्देश्यों दोनों को समझा, जिससे उनकी सिफारिशें व्यावहारिक और प्राप्त करने योग्य रहीं।",
    "test-3":
      "ऑडिट और सुधार कार्य ने हमें स्पष्ट रूप से दिखाया कि हमारी प्रक्रियाएं कहाँ अनावश्यक अड़चनें पैदा कर रही थीं। Arav Innovations पूरी मूल्यांकन प्रक्रिया में वस्तुनिष्ठ, विस्तृत और समाधान-केंद्रित रहा।",
    "test-4":
      "Arav Innovations में रणनीतिक सोच और व्यावहारिक तकनीकी क्षमता का सशक्त संयोजन है। उन्होंने हमारी आवश्यकताओं को समझने में समय दिया और हमें अधिक स्केलेबल तकनीकी नींव की ओर बढ़ने में मदद की।",
    "test-5":
      "Arav Innovations ने समझा कि हमारी मार्केटिंग चुनौती केवल दृश्यता बढ़ाने तक सीमित नहीं थी। उन्होंने पोज़िशनिंग, दर्शकों की प्रासंगिकता और मापने योग्य डिमांड जनरेशन पर ध्यान केंद्रित किया।",
    "test-6":
      "हमें वेब और एप्लिकेशन विकास के प्रति Arav Innovations का दृष्टिकोण पसंद आया। उन्होंने तत्काल आवश्यकताओं से आगे बढ़कर स्केलेबिलिटी, उपयोगिता और दीर्घकालिक रखरखाव पर विचार किया।",
    "test-7":
      "हमारी SEO आवश्यकताएँ केवल कीवर्ड रैंकिंग सुधारने से कहीं अधिक थीं। Arav Innovations ने हमारी तकनीकी नींव, कंटेंट संरचना, इंडेक्सिंग और समग्र सर्च विज़िबिलिटी का व्यवस्थित विश्लेषण किया।",
    "test-8":
      "Arav Innovations ने हमारी जोखिम, अनुपालन और गवर्नेंस आवश्यकताओं पर एक व्यावहारिक दृष्टिकोण प्रस्तुत किया। जटिल आवश्यकताओं को सरल बनाने की उनकी क्षमता विशेष रूप से मूल्यवान रही।",
    "test-9":
      "Arav Innovations ने केवल लेटेस्ट ट्रेंड का अनुसरण करने के बजाय व्यवसाय और कार्यान्वयन के दृष्टिकोण से AI का मूल्यांकन करने में हमारी मदद की और व्यावहारिक समाधान तैयार किए।",
    "test-10":
      "Arav Innovations द्वारा प्रदान किए गए विशेषज्ञ हमारे तकनीकी वातावरण में तेजी से घुल-मिल गए। ज्ञान हस्तांतरण पर उनका ध्यान भी उतना ही मूल्यवान रहा, जिससे हमारी आंतरिक टीम अधिक सक्षम हुई।",
    "test-11":
      "Arav Innovations के साथ काम करने से हमें अपनी तकनीक और परिचालन प्रक्रियाओं को सुधारने का एक अधिक संरचित दृष्टिकोण मिला। उन्होंने अनावश्यक जटिलता बढ़ाए बिना कार्यप्रवाह सरल बनाए।",
    "test-12":
      "Arav Innovations की खासियत व्यावसायिक रणनीति को तकनीकी निष्पादन से जोड़ने की उनकी क्षमता है। वे एक मूल्यवान रणनीतिक टेक्नोलॉजी पार्टनर हैं।",
  },
  ar: {
    "test-1":
      "قدمت Arav Innovations الهيكلة التي كان يحتاجها خارطة طريقنا التقنية. فهموا أولويات أعمالنا قبل التوصية بالبنية ونهج التنفيذ المناسبين، وتميزوا بقدرتهم على تحويل القرارات التقنية المعقدة إلى نتائج أعمال عملية.",
    "test-2":
      "ساعدتنا Arav Innovations على إضفاء مزيد من الوضوح على مبادرات التحول الرقمي لدينا. فهم فريقهم متطلباتنا التقنية وأهدافنا التجارية معاً، مما جعل توصياتهم عملية وقابلة للتنفيذ.",
    "test-3":
      "منحتنا مهمة التدقيق والتحسين رؤية أوضح حول المواضع التي كانت تسبب احتكاكاً غير ضروري في عملياتنا. كانت Arav Innovations موضوعية ومفصلة ومركزة على الحلول طوال التقييم.",
    "test-4":
      "تمتلك Arav Innovations مزيجاً قوياً من التفكير الاستراتيجي والقدرة التقنية العملية. استثمروا الوقت لفهم متطلباتنا وساعدونا في الانتقال نحو أساس تقني أكثر قابلية للتوسع.",
    "test-5":
      "فهمت Arav Innovations أن تحدينا التسويقي لا يقتصر على زيادة الظهور فحسب، بل ركزوا على التموضع وملاءمة الجمهور وتوليد الطلب القابل للقياس.",
    "test-6":
      "قدّرنا نهج Arav Innovations في تطوير الويب والتطبيقات. نظروا إلى ما هو أبعد من المتطلبات الفورية وراعوا قابلية التوسع وسهولة الاستخدام والصيانة طويلة الأمد.",
    "test-7":
      "تجاوزت متطلبات تحسين محركات البحث لدينا مجرد تحسين ترتيب الكلمات المفتاحية. درست Arav Innovations الأساس التقني وهيكل المحتوى والفهرسة والظهور العام في البحث.",
    "test-8":
      "قدمت Arav Innovations منظوراً عملياً لمتطلبات المخاطر والامتثال والحوكمة لدينا. وكانت قدرتهم على تبسيط المتطلبات المعقدة ذات قيمة كبيرة بشكل خاص.",
    "test-9":
      "ساعدتنا Arav Innovations على تقييم الذكاء الاصطناعي من منظور الأعمال والتنفيذ بدلاً من مجرد اتباع أحدث الاتجاهات، وحوّلوا الفرص إلى حلول عملية.",
    "test-10":
      "تكيّف المختصون الذين وفرتهم Arav Innovations بسرعة مع بيئتنا التقنية وساهموا بفعالية. وكان تركيزهم على نقل المعرفة قيمة إضافية عززت كفاءة فريقنا الداخلي.",
    "test-11":
      "منحنا العمل مع Arav Innovations نهجاً أكثر تنظيماً لتحسين تقنياتنا وعملياتنا التشغيلية عبر تبسيط سير العمل دون تعقيد غير ضروري.",
    "test-12":
      "ما يميز Arav Innovations هو قدرتهم على ربط استراتيجية الأعمال بالتنفيذ التقني. إنهم شريك تقني استراتيجي قيّم.",
  },
  de: {
    "test-1":
      "Arav Innovations brachte die dringend benötigte Struktur in unsere Technologie-Roadmap. Sie verstanden unsere Geschäftsprioritäten, bevor sie Architektur und Umsetzung empfahlen, und übersetzten komplexe Entscheidungen in praktische Ergebnisse.",
    "test-2":
      "Arav Innovations half uns, mehr Klarheit in unsere Initiativen zur digitalen Transformation zu bringen. Das Team verstand sowohl unsere technischen Anforderungen als auch unsere Geschäftsziele.",
    "test-3":
      "Das Audit- und Verbesserungsprojekt zeigte uns klar, wo unsere Prozesse unnötige Reibung verursachten. Arav Innovations arbeitete durchgehend objektiv, detailliert und lösungsorientiert.",
    "test-4":
      "Arav Innovations verbindet strategisches Denken mit praktischer technischer Umsetzung. Sie nahmen sich Zeit für unsere Anforderungen und halfen uns auf eine skalierbarere Technologiebasis.",
    "test-5":
      "Arav Innovations verstand, dass unsere Marketing-Herausforderung nicht nur aus mehr Sichtbarkeit bestand. Sie konzentrierten sich auf Positionierung, Zielgruppenrelevanz und messbare Nachfragegenerierung.",
    "test-6":
      "Wir schätzten den Ansatz von Arav Innovations in der Web- und App-Entwicklung. Sie blickten über unmittelbare Anforderungen hinaus auf Skalierbarkeit, Benutzerfreundlichkeit und Wartbarkeit.",
    "test-7":
      "Unsere SEO-Anforderungen gingen weit über reine Keyword-Rankings hinaus. Arav Innovations prüfte unser technisches Fundament, Content-Struktur, Indexierung und organische Sichtbarkeit.",
    "test-8":
      "Arav Innovations brachte eine praxisnahe Perspektive in unsere Risiko-, Compliance- und Governance-Anforderungen ein und vereinfachte komplexe Vorgaben spürbar.",
    "test-9":
      "Arav Innovations half uns, KI aus Geschäfts- und Umsetzungssicht zu bewerten statt nur Trends zu folgen, und überführte Chancen in praxisgerechte Lösungen.",
    "test-10":
      "Die Experten von Arav Innovations fanden sich schnell in unserer technischen Umgebung zurecht. Ihr Fokus auf Wissenstransfer stärkte unser internes Team nachhaltig.",
    "test-11":
      "Die Zusammenarbeit mit Arav Innovations gab uns einen strukturierteren Ansatz zur Verbesserung von Technologie und Abläufen ohne unnötige Komplexität.",
    "test-12":
      "Was Arav Innovations auszeichnet, ist die Fähigkeit, Geschäftsstrategie mit technischer Umsetzung zu verbinden. Ein wertvoller strategischer Technologiepartner.",
  },
  fr: {
    "test-1":
      "Arav Innovations a apporté une structure essentielle à notre feuille de route technologique. Ils ont compris nos priorités avant de recommander l'architecture et l'approche d'implémentation adaptées.",
    "test-2":
      "Arav Innovations nous a aidés à clarifier nos initiatives de transformation numérique en combinant une compréhension fine de nos enjeux techniques et de nos objectifs métier.",
    "test-3":
      "La mission d'audit et d'amélioration a mis en évidence les frictions inutiles dans nos processus. L'équipe est restée objective, rigoureuse et orientée solutions.",
    "test-4":
      "Arav Innovations associe réflexion stratégique et expertise technique concrète. Ils nous ont accompagnés vers une fondation technologique plus évolutive.",
    "test-5":
      "Arav Innovations a compris que notre défi marketing dépassait la simple visibilité, en ciblant le positionnement, la pertinence de l'audience et la génération de demande mesurable.",
    "test-6":
      "Nous avons apprécié l'approche d'Arav Innovations en développement web et applicatif, pensée dès le départ pour la scalabilité, l'ergonomie et la maintenabilité.",
    "test-7":
      "Nos besoins SEO allaient bien au-delà du positionnement de mots-clés. Arav Innovations a analysé nos fondations techniques, la structure de contenu et l'indexation.",
    "test-8":
      "Arav Innovations a apporté une approche pratique à nos enjeux de risque, conformité et gouvernance, rendant des exigences complexes beaucoup plus lisibles.",
    "test-9":
      "Arav Innovations nous a aidés à évaluer l'IA selon sa valeur métier réelle plutôt que par simple effet de mode, en livrant des solutions concrètes.",
    "test-10":
      "Les professionnels mis à disposition par Arav Innovations se sont rapidement intégrés et ont privilégié le transfert de compétences vers nos équipes internes.",
    "test-11":
      "Travailler avec Arav Innovations nous a apporté une méthode plus structurée pour simplifier nos flux de travail sans introduire de complexité inutile.",
    "test-12":
      "Ce qui distingue Arav Innovations est sa capacité à relier stratégie d'entreprise et exécution technologique. Un partenaire stratégique précieux.",
  },
  es: {
    "test-1":
      "Arav Innovations aportó la estructura que necesitaba nuestra hoja de ruta tecnológica. Entendieron nuestras prioridades de negocio antes de recomendar la arquitectura adecuada.",
    "test-2":
      "Arav Innovations nos ayudó a dar mayor claridad a nuestras iniciativas de transformación digital, alineando requisitos técnicos y objetivos comerciales con recomendaciones prácticas.",
    "test-3":
      "La auditoría y mejora de procesos nos dio una visión clara de dónde se generaba fricción innecesaria. El equipo fue objetivo, detallado y orientado a soluciones.",
    "test-4":
      "Arav Innovations combina pensamiento estratégico y capacidad técnica práctica, ayudándonos a avanzar hacia una base tecnológica más escalable.",
    "test-5":
      "Arav Innovations entendió que nuestro reto de marketing iba más allá de la visibilidad, enfocándose en posicionamiento, relevancia y generación de demanda medible.",
    "test-6":
      "Valoramos su enfoque en desarrollo web y de aplicaciones, considerando escalabilidad, usabilidad y mantenimiento a largo plazo desde el inicio.",
    "test-7":
      "Nuestros requisitos de SEO iban mucho más allá del posicionamiento de palabras clave. Analizaron la base técnica, la estructura del contenido y la indexación.",
    "test-8":
      "Arav Innovations aportó una perspectiva práctica en riesgo, cumplimiento y gobernanza, simplificando requisitos complejos de forma muy valiosa.",
    "test-9":
      "Nos ayudaron a evaluar la IA desde la perspectiva de negocio e implementación en lugar de seguir modas tecnológicas, entregando soluciones reales.",
    "test-10":
      "Los especialistas de Arav Innovations se adaptaron rápidamente y priorizaron la transferencia de conocimiento, fortaleciendo a nuestro equipo interno.",
    "test-11":
      "Trabajar con Arav Innovations nos dio un enfoque estructurado para simplificar flujos de trabajo y mejorar la eficiencia sin complejidad innecesaria.",
    "test-12":
      "Lo que distingue a Arav Innovations es su capacidad de conectar la estrategia empresarial con la ejecución tecnológica. Un socio estratégico valioso.",
  },
};

const STREAM_QUOTES: QuoteMap = {
  hi: {
    "stream-nexora":
      "Arav Innovations ने हमारी प्रक्रियाओं को सुव्यवस्थित करने और कई टीमों में दक्षता सुधारने में मदद की। उनका दृष्टिकोण संरचित और परिणाम-केंद्रित है।",
    "stream-kriyan":
      "पेशेवर टीम, स्पष्ट संवाद और हमारे उद्योग की चुनौतियों की गहरी समझ। उन्होंने ठीक वही समय पर डिलीवर किया जिसकी हमें आवश्यकता थी।",
    "stream-mindforge":
      "डिजिटल ट्रांसफ़ॉर्मेशन और प्रोसेस ऑटोमेशन में उनकी विशेषज्ञता ने हमारे व्यवसाय में वास्तविक मूल्य जोड़ा।",
    "stream-solvix":
      "हमारी विकास यात्रा के लिए एक विश्वसनीय पार्टनर। उनकी टीम जानकार, उत्तरदायी और समाधान-केंद्रित है।",
    "stream-logitech":
      "उन्होंने हमारी व्यावसायिक आवश्यकताओं को जल्दी समझा और एक व्यावहारिक व आसानी से अपनाने योग्य समाधान दिया।",
    "stream-cloudsphere":
      "Arav Innovations ने हमारी डिजिटल पहलों में संरचित योजना, स्पष्ट आर्किटेक्चर और विश्वसनीय कार्यान्वयन सहायता प्रदान की।",
  },
  ar: {
    "stream-nexora":
      "ساعدتنا Arav Innovations على تبسيط عملياتنا وتحسين الكفاءة عبر فرق متعددة. نهجهم منظم ويركز على النتائج.",
    "stream-kriyan":
      "فريق محترف وتواصل واضح وفهم عميق لتحديات قطاعنا. سلموا بالضبط ما كنا بحاجة إليه في الوقت المحدد.",
    "stream-mindforge":
      "أضافت خبرتهم في التحول الرقمي وأتمتة العمليات قيمة حقيقية لأعمالنا.",
    "stream-solvix":
      "شريك موثوق لرحلة نمونا. فريقهم متمكن وسريع الاستجابة وموجه نحو الحلول.",
    "stream-logitech":
      "فهموا احتياجات أعمالنا بسرعة وقدموا حلاً عملياً وسهل التبني.",
    "stream-cloudsphere":
      "جلبت Arav Innovations تخطيطاً منظماً وتوصيات معمارية واضحة ودعماً موثوقاً للتنفيذ.",
  },
  de: {
    "stream-nexora":
      "Arav Innovations half uns, Prozesse zu verschlanken und die Effizienz teamübergreifend zu steigern. Ihr Ansatz ist strukturiert und ergebnisorientiert.",
    "stream-kriyan":
      "Professionelles Team, klare Kommunikation und starkes Verständnis unserer Branchenherausforderungen. Pünktlich genau das geliefert, was wir brauchten.",
    "stream-mindforge":
      "Ihre Expertise in digitaler Transformation und Prozessautomatisierung brachte unserem Unternehmen echten Mehrwert.",
    "stream-solvix":
      "Ein verlässlicher Partner für unsere Wachstumsreise – kompetent, reaktionsschnell und lösungsorientiert.",
    "stream-logitech":
      "Sie verstanden unsere Anforderungen schnell und lieferten eine praxisnahe, leicht zu adaptierende Lösung.",
    "stream-cloudsphere":
      "Arav Innovations brachte strukturierte Planung, klare Architektur-Empfehlungen und zuverlässige Umsetzung.",
  },
  fr: {
    "stream-nexora":
      "Arav Innovations nous a aidés à rationaliser nos processus et à améliorer l'efficacité entre les équipes avec une approche structurée.",
    "stream-kriyan":
      "Équipe professionnelle, communication claire et excellente compréhension de nos enjeux sectoriels. Livraison conforme et dans les délais.",
    "stream-mindforge":
      "Leur expertise en transformation numérique et automatisation a apporté une réelle valeur à notre entreprise.",
    "stream-solvix":
      "Un partenaire fiable pour notre croissance : compétent, réactif et orienté solutions.",
    "stream-logitech":
      "Ils ont compris nos besoins rapidement et livré une solution pratique et facile à adopter.",
    "stream-cloudsphere":
      "Arav Innovations a apporté une planification structurée, une architecture claire et un accompagnement fiable.",
  },
  es: {
    "stream-nexora":
      "Arav Innovations nos ayudó a optimizar procesos y mejorar la eficiencia entre equipos con un enfoque estructurado y orientado a resultados.",
    "stream-kriyan":
      "Equipo profesional, comunicación clara y gran comprensión de nuestros retos. Entregaron exactamente lo que necesitábamos a tiempo.",
    "stream-mindforge":
      "Su experiencia en transformación digital y automatización aportó un valor real a nuestro negocio.",
    "stream-solvix":
      "Un socio confiable para nuestro crecimiento: experto, ágil y orientado a soluciones.",
    "stream-logitech":
      "Comprendieron nuestras necesidades rápidamente y entregaron una solución práctica y fácil de adoptar.",
    "stream-cloudsphere":
      "Arav Innovations aportó planificación estructurada, recomendaciones claras de arquitectura y soporte confiable.",
  },
};

export function getLocalizedTestimonials(locale: string): Testimonial[] {
  if (locale === "en") return testimonialsData;
  const map = TESTIMONIAL_QUOTES[locale as Exclude<SupportedLocale, "en">];
  if (!map) return testimonialsData;
  return testimonialsData.map((t) => ({
    ...t,
    quote: map[t.id] || t.quote,
  }));
}

export function getLocalizedStreamTestimonials(locale: string): StreamTestimonial[] {
  if (locale === "en") return streamTestimonialsData;
  const map = STREAM_QUOTES[locale as Exclude<SupportedLocale, "en">];
  if (!map) return streamTestimonialsData;
  return streamTestimonialsData.map((t) => ({
    ...t,
    quote: map[t.id] || t.quote,
  }));
}
