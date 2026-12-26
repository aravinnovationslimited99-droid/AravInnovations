import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { MessageSquare, X, Send, Bot, ExternalLink, Mic, Volume2, VolumeX, Sparkles, CheckCircle2, ArrowRight, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { useSiteConfig } from "@/lib/site-config";
import { useSiteContent } from "@/lib/site-content";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useChatbotAttention } from "@/components/chatbot/useChatbotAttention";
import {
  findIntent,
  chatbotIntents,
  ChatSessionContext,
  ChatbotIntentOption,
  serviceCardsData,
  productCardsData,
  getGreetingQuickReplies,
  ServiceCardData,
  ProductCardData,
} from "@/data/chatbot-knowledge";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: ChatbotIntentOption[];
  recommendedServiceSlug?: string;
  recommendedProductSlug?: string;
  isLeadConfirm?: boolean;
}

function cleanSpeechText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, (_, p1) => p1)
    .replace(/https?:\/\/[^\s)]+/g, "")
    .replace(/[*_#`~]/g, "")
    .replace(/[•●▪]/g, ", ")
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getBestVoiceForLocale(locale: string, targetLang: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const normalizedTarget = targetLang.replace(/_/g, "-").toLowerCase();
  const langPrefix = normalizedTarget.split("-")[0];

  let match = voices.find((v) => v.lang.replace(/_/g, "-").toLowerCase() === normalizedTarget);
  if (!match) {
    match = voices.find((v) => v.lang.replace(/_/g, "-").toLowerCase().startsWith(langPrefix));
  }
  if (!match && locale === "hi") {
    match = voices.find((v) => /hindi|india/i.test(v.name));
  }
  if (!match && locale === "ar") {
    match = voices.find((v) => /arabic/i.test(v.name));
  }
  return match || null;
}

export function ChatbotWidget() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Chatbot");
  const { config } = useSiteConfig();
  const { content } = useSiteContent();
  const router = useRouter();

  if (pathname?.includes("/admin")) {
    return null;
  }

  const chatbotKB = content.chatbotKB;
  const isMasterOn = config.chatbotEnabled && chatbotKB?.masterEnabled !== false;

  const [shouldShowLauncher, setShouldShowLauncher] = React.useState(true);
  const [isOpen, setIsOpen] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();
  const {
    invitation,
    isAttentionPulse,
    dismissInvitation,
    markInteracted,
    activeContext,
  } = useChatbotAttention({
    isOpen,
    isMasterOn,
    shouldShowLauncher,
    pathname,
  });
  const [isTyping, setIsTyping] = React.useState(false);
  const [isListening, setIsListening] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speakingMsgId, setSpeakingMsgId] = React.useState<string | null>(null);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = React.useState(false);
  const recognitionRef = React.useRef<any>(null);
  const finalTranscriptRef = React.useRef<string>("");
  const isVoiceTurnRef = React.useRef<boolean>(false);

  const [sessionContext, setSessionContext] = React.useState<ChatSessionContext>(() => {
    if (typeof window !== "undefined") {
      try {
        const savedContext = sessionStorage.getItem("arav_chat_context");
        if (savedContext) {
          const parsed = JSON.parse(savedContext);
          return { ...parsed, locale };
        }
      } catch {
        // ignore
      }
    }
    return {
      locale,
      conversationStage: "GREETING",
      history: [],
    };
  });

  const [leadFormState, setLeadFormState] = React.useState({
    name: "",
    company: "",
    industry: "",
    email: "",
    phone: "",
    requirement: "",
  });

  const getInitialWelcomeMessage = (userName?: string): ChatMessage => {
    if (userName) {
      const text =
        locale === "hi"
          ? `नमस्ते ${userName}! 👋 आपसे मिलकर दोबारा खुशी हुई।\n\nआज आप किस परियोजना या तकनीक पर काम करना चाहते हैं?`
          : locale === "de"
          ? `Hallo ${userName}! 👋 Schön, Sie wiederzusehen.\n\nWobei kann ich Ihnen heute bei Arav Innovations helfen?`
          : locale === "ar"
          ? `أهلاً ${userName}! 👋 يسعدنا التواصل معك مجدداً.\n\nما الذي تتطلع لبنائه أو تحسينه اليوم؟`
          : `Hi ${userName}! 👋 Great to see you again.\n\nWhat are you working on right now?`;

      return {
        id: "welcome-name",
        sender: "bot",
        text,
        options: getGreetingQuickReplies(locale, userName),
      };
    }

    const defaultIntro =
      chatbotKB?.defaultGreeting ||
      (locale === "hi"
        ? "नमस्ते! 👋 मैं आरव इनोवेशन सहायक हूँ।\n\nमैं सही तकनीक, डिजिटल ग्रोथ, एआई या अनुपालन समाधान खोजने में आपकी मदद कर सकता हूँ।\n\nआप अभी किस पर काम कर रहे हैं?"
        : locale === "de"
        ? "Hallo! 👋 Ich bin der Arav Innovations Assistent.\n\nIch helfe Ihnen, die richtige Technologie-, Wachstums-, KI- oder Compliance-Lösung zu finden.\n\nWoran arbeiten Sie derzeit?"
        : locale === "ar"
        ? "مرحباً! 👋 أنا مساعد آراف إينوفيشينز.\n\nيمكنني مساعدتك في تحديد الحل التقني، النمو الرقمي، أو الذكاء الاصطناعي المناسب.\n\nما الذي تعمل عليه الآن؟"
        : "Hi! 👋 I'm the Arav Innovations assistant.\n\nI can help you figure out the right technology, digital growth, AI, or governance solution.\n\nWhat are you working on right now?");

    return {
      id: "welcome",
      sender: "bot",
      text: defaultIntro,
      options: getGreetingQuickReplies(locale),
    };
  };

  const [messages, setMessages] = React.useState<ChatMessage[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const savedMessages = sessionStorage.getItem("arav_chat_messages");
        if (savedMessages) {
          const parsed = JSON.parse(savedMessages);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch {
        // ignore
      }
    }
    return [getInitialWelcomeMessage(sessionContext.userName)];
  });

  const [inputText, setInputText] = React.useState("");
  const [leadSubmitted, setLeadSubmitted] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const initialInputRef = React.useRef<string>("");
  const [voiceStatusMsg, setVoiceStatusMsg] = React.useState<string | null>(null);

  // Clean up speech synthesis and speech recognition on unmount
  React.useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Listen for browser voices list loading
  React.useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  const updateContext = (newCtx: Partial<ChatSessionContext>) => {
    setSessionContext((prev) => {
      const updated = { ...prev, ...newCtx };
      try {
        sessionStorage.setItem("arav_chat_context", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  // Save messages to session storage
  React.useEffect(() => {
    try {
      if (messages.length > 0) {
        sessionStorage.setItem("arav_chat_messages", JSON.stringify(messages));
      }
    } catch {
      // ignore
    }
  }, [messages]);

  const stopSpeaking = React.useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingMsgId(null);
  }, []);

  const speakMessage = React.useCallback(
    (msgId: string, rawText: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }

      window.speechSynthesis.cancel();

      const spokenText = cleanSpeechText(rawText);
      if (!spokenText) {
        setIsSpeaking(false);
        setSpeakingMsgId(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(spokenText);
      const targetLang =
        locale === "hi"
          ? "hi-IN"
          : locale === "de"
          ? "de-DE"
          : locale === "ar"
          ? "ar-SA"
          : chatbotKB?.speechLanguage || "en-US";

      utterance.lang = targetLang;

      const voice = getBestVoiceForLocale(locale, targetLang);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setSpeakingMsgId(msgId);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeakingMsgId(null);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeakingMsgId(null);
      };

      setSpeakingMsgId(msgId);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [locale, chatbotKB?.speechLanguage]
  );

  const toggleReadAloud = (msgId: string, rawText: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceStatusMsg("Read Aloud is not supported in this browser.");
      setTimeout(() => setVoiceStatusMsg(null), 3000);
      return;
    }

    if (speakingMsgId === msgId) {
      stopSpeaking();
      return;
    }

    speakMessage(msgId, rawText);
  };

  const cancelListening = React.useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
    }
    finalTranscriptRef.current = "";
    setIsListening(false);
    setInputText("");
  }, []);

  const toggleListening = async () => {
    // Stop any ongoing speech playback immediately
    stopSpeaking();

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
      return;
    }

    if (typeof window === "undefined") return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceStatusMsg("Voice input is not supported in this browser. Please use text input.");
      setTimeout(() => setVoiceStatusMsg(null), 4000);
      return;
    }

    setVoiceStatusMsg(null);

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch (err: any) {
        if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
          setVoiceStatusMsg("Microphone access was denied. Please allow microphone access for this site.");
        } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
          setVoiceStatusMsg("No microphone hardware found.");
        } else {
          setVoiceStatusMsg("Microphone access could not be granted. Please check browser settings.");
        }
        setTimeout(() => setVoiceStatusMsg(null), 4000);
        return;
      }
    }

    try {
      finalTranscriptRef.current = "";
      initialInputRef.current = inputText.trim();

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      const speechLang =
        locale === "hi"
          ? "hi-IN"
          : locale === "de"
          ? "de-DE"
          : locale === "ar"
          ? "ar-SA"
          : chatbotKB?.speechLanguage || "en-US";

      recognition.lang = speechLang;

      recognition.onstart = () => {
        finalTranscriptRef.current = "";
        setIsListening(true);
        setVoiceStatusMsg(null);
      };

      recognition.onresult = (event: any) => {
        let interim = "";
        let final = "";
        for (let i = 0; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript + " ";
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        const currentText = (final || interim).trim();
        if (currentText) {
          finalTranscriptRef.current = currentText;
          if (initialInputRef.current) {
            setInputText(`${initialInputRef.current} ${currentText}`);
          } else {
            setInputText(currentText);
          }
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        const err = event?.error;
        if (err === "aborted") return;
        if (err === "not-allowed" || err === "service-not-allowed") {
          setVoiceStatusMsg("Microphone access was denied. Please allow microphone access.");
        } else if (err === "no-speech") {
          setVoiceStatusMsg("No speech detected. Please click the mic and try again.");
        } else {
          setVoiceStatusMsg("Voice input couldn't start. Please try again.");
        }
        setTimeout(() => setVoiceStatusMsg(null), 4000);
      };

      recognition.onend = () => {
        setIsListening(false);
        const textToSubmit = finalTranscriptRef.current.trim();
        if (textToSubmit && textToSubmit.length > 0) {
          finalTranscriptRef.current = "";
          setInputText("");
          // Two-way voice: user spoke, auto-submit message and automatically speak response
          processUserMessage(textToSubmit, true);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceStatusMsg("Could not start speech recognition. Please try again.");
      setTimeout(() => setVoiceStatusMsg(null), 3000);
    }
  };

  // Delayed launcher trigger
  React.useEffect(() => {
    if (!isMasterOn) return;

    try {
      if (sessionStorage.getItem("arav_chat_dismissed") === "true") {
        setShouldShowLauncher(true);
        return;
      }
    } catch {
      // ignore
    }

    let triggered = false;

    const showLauncher = () => {
      if (!triggered) {
        triggered = true;
        setShouldShowLauncher(true);
        cleanup();
      }
    };

    const handleScroll = () => {
      if (window.scrollY > 150) showLauncher();
    };

    const handleClick = () => showLauncher();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });

    const timer = setTimeout(() => {
      showLauncher();
    }, (config.chatbotDelaySeconds || 10) * 1000);

    const cleanup = () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("click", handleClick);
      clearTimeout(timer);
    };

    return cleanup;
  }, [isMasterOn, config.chatbotDelaySeconds]);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, isTyping]);

  if (!isMasterOn) return null;

  const handleOpen = () => {
    const hadInvitation = Boolean(invitation);
    markInteracted();
    setIsOpen(true);
    setShouldShowLauncher(true);
    trackEvent({
      type: "chatbot_launcher_clicked",
      hadInvitation,
      context: invitation?.context || activeContext,
    });
    trackEvent({ type: "chatbot_started" });
  };

  const handleMinimize = () => {
    setIsOpen(false);
    setShouldShowLauncher(true);
    stopSpeaking();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
    }
    setIsListening(false);
    try {
      sessionStorage.setItem("arav_chat_dismissed", "true");
    } catch {
      // ignore
    }
  };

  const [isSubmittingLead, setIsSubmittingLead] = React.useState(false);

  // Centralized lead submission to backend
  const handleLeadSubmitInternal = async (overrideData?: typeof leadFormState, isVoiceSubmit?: boolean) => {
    if (isSubmittingLead) return;
    setIsSubmittingLead(true);
    setIsTyping(true);

    const dataToSend = overrideData || leadFormState;
    const nameVal = dataToSend.name || sessionContext.userName || "Website Visitor";
    const companyVal = dataToSend.company || sessionContext.userCompany || "Independent / Enterprise";
    const emailVal = dataToSend.email || sessionContext.userEmail || "";
    const phoneVal = dataToSend.phone || sessionContext.userPhone || "N/A";
    const serviceVal = sessionContext.mentionedService || "IT Strategy & Implementation";
    const reqVal = dataToSend.requirement || sessionContext.userRequirement || "Inquiry captured via Arav Assistant";

    const userMessages = messages.filter((m) => m.sender === "user").map((m) => m.text);
    const originalQueryVal = sessionContext.userRequirement || (userMessages.length > 0 ? userMessages[0] : reqVal);

    const contextVal = messages.slice(-6).map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameVal,
          company: companyVal,
          email: emailVal,
          phone: phoneVal,
          service: serviceVal,
          industry: dataToSend.industry || sessionContext.mentionedIndustry || undefined,
          requirement: reqVal,
          originalQuery: originalQueryVal,
          conversationContext: contextVal,
          timeline: "1 - 3 Months",
          source: "chatbot",
        }),
      });

      const data = await res.json();
      setIsTyping(false);
      setIsSubmittingLead(false);

      if (res.ok && data.success) {
        setLeadSubmitted(true);
        updateContext({ leadStep: undefined, conversationStage: "CONFIRMATION_STATE" });
        trackEvent({ type: "chatbot_lead", intent: "chatbot_enquiry", service: serviceVal });

        const confirmText =
          locale === "hi"
            ? "आरव इनोवेशन से संपर्क करने के लिए धन्यवाद! आपकी पूछताछ सफलतापूर्वक दर्ज हो गई है। हमारी टीम आपके अनुरोध की समीक्षा करेगी और जल्द ही आपसे संपर्क करेगी।\n\nयदि आपके कोई अन्य प्रश्न हैं, तो बेझिझक पूछें।"
            : locale === "de"
            ? "Vielen Dank für Ihre Kontaktaufnahme mit Arav Innovations! Ihre Anfrage wurde erfolgreich übermittelt. Unser Team wird Ihre Anfrage prüfen und sich in Kürze mit Ihnen in Verbindung setzen.\n\nWenn Sie weitere Fragen haben, können Sie diese gerne stellen."
            : locale === "ar"
            ? "شكراً لتواصلك مع آراف إينوفيشينز! تم تقديم استفسارك بنجاح. سيقوم فريقنا بمراجعة طلبك والتواصل معك قريباً.\n\nإذا كان لديك أي أسئلة أخرى، فلا تتردد في السؤال."
            : "Thank you for reaching out to Arav Innovations! Your query has been successfully submitted. Our team will review your request and get in touch with you soon.\n\nIf you have any further questions, feel free to ask.";

        const confirmMsg: ChatMessage = {
          id: `bot-confirm-${Date.now()}`,
          sender: "bot",
          text: confirmText,
          options: [
            {
              label: locale === "hi" ? "और सेवाएं देखें →" : locale === "de" ? "Weitere Services entdecken →" : locale === "ar" ? "استكشف المزيد من الخدمات →" : "Explore More Services →",
              action: "navigate",
              route: "/services",
            },
          ],
        };

        setMessages((prev) => [...prev, confirmMsg]);
        if (isVoiceSubmit || isVoiceTurnRef.current || voiceOutputEnabled || chatbotKB?.autoReadAloud) {
          speakMessage(confirmMsg.id, confirmMsg.text);
        }
      } else {
        const fieldError =
          Array.isArray(data?.errors) && data.errors.length > 0
            ? data.errors.map((e: { message?: string }) => e.message).filter(Boolean).join(" ")
            : "";
        const serverMessage =
          fieldError || (typeof data?.message === "string" ? data.message : "");
        const errorText =
          locale === "hi"
            ? "हम अभी आपकी पूछताछ प्रस्तुत नहीं कर सके। कृपया पुनः प्रयास करें।"
            : locale === "de"
            ? "Wir konnten Ihre Anfrage derzeit nicht übermitteln. Bitte versuchen Sie es erneut."
            : locale === "ar"
            ? "لم نتمكن من تقديم استفسارك الآن. يرجى المحاولة مرة أخرى."
            : serverMessage || "We couldn't submit your inquiry right now. Please try again.";

        const errorMsg: ChatMessage = {
          id: `bot-error-${Date.now()}`,
          sender: "bot",
          text: errorText,
          options: [
            {
              label: locale === "hi" ? "पुनः प्रयास करें 🔄" : locale === "de" ? "Erneut versuchen 🔄" : "Retry Submission 🔄",
              action: "intent_trigger",
              payload: "confirm_submit_lead",
            },
          ],
        };

        setMessages((prev) => [...prev, errorMsg]);
      }
    } catch {
      setIsTyping(false);
      setIsSubmittingLead(false);

      const errorText = "We couldn't submit your inquiry right now. Please try again.";
      const errorMsg: ChatMessage = {
        id: `bot-error-${Date.now()}`,
        sender: "bot",
        text: errorText,
        options: [
          {
            label: "Retry Submission 🔄",
            action: "intent_trigger",
            payload: "confirm_submit_lead",
          },
        ],
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  // Handle clicking contextual option chips
  const handleOptionClick = (option: ChatbotIntentOption) => {
    trackEvent({ type: "chatbot_quick_action", label: option.label });
    if (option.action === "show_service_link" && option.route) {
      trackEvent({ type: "service_view", serviceSlug: option.route, serviceTitle: option.label });
      router.push(option.route);
      return;
    }

    if (option.route && option.action === "navigate") {
      router.push(option.route);
      return;
    }

    if (option.payload === "confirm_submit_lead") {
      handleLeadSubmitInternal();
      return;
    }

    stopSpeaking();

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: option.label,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      let botMsg: ChatMessage;

      if (option.action === "intent_trigger" && option.payload) {
        const intentObj = chatbotIntents.find((i) => i.id === option.payload);
        if (intentObj) {
          const langKey = (locale === "hi" ? "hi" : locale === "de" ? "de" : locale === "ar" ? "ar" : "en") as "en" | "hi" | "de" | "ar";
          let text = intentObj.response[langKey] || intentObj.response.en;

          if (sessionContext.userName && !text.includes("👋") && Math.random() < 0.3) {
            const namePrefix = locale === "hi" ? `${sessionContext.userName}, ` : locale === "de" ? `Gut, ${sessionContext.userName}. ` : `Got it, ${sessionContext.userName}. `;
            text = `${namePrefix}${text}`;
          }

          const opts = intentObj.options ? intentObj.options[langKey] || intentObj.options.en : undefined;

          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text,
            options: opts,
            recommendedServiceSlug: intentObj.associatedServiceSlug,
            recommendedProductSlug: intentObj.associatedProductSlug,
          };
          updateContext({
            lastIntentId: intentObj.id,
            mentionedService: intentObj.associatedServiceSlug || sessionContext.mentionedService,
            mentionedProduct: intentObj.associatedProductSlug || sessionContext.mentionedProduct,
          });
        } else {
          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text: "Let me help you explore our capabilities or connect with our team. What are you looking to achieve?",
            options: getGreetingQuickReplies(locale, sessionContext.userName),
          };
        }
      } else if (option.action === "progressive_lead") {
        const prefills = option.payload || "Expert Consultation";
        setLeadFormState((prev) => ({ ...prev, requirement: prefills }));

        if (!sessionContext.userName) {
          updateContext({ userRequirement: prefills, leadStep: "NAME", conversationStage: "LEAD_CAPTURE" });
          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text: locale === "hi"
              ? "ज़रूर! मैं आपको हमारी टीम से जोड़ने में मदद करूँगा। 🤝\n\nआगे बढ़ने से पहले, आपका नाम क्या है?"
              : locale === "de"
              ? "Gerne! Ich verbinde Sie mit unserem Team. 🤝\n\nWie heißen Sie?"
              : "Sure! I'd be happy to connect you with an Arav specialist. 🤝\n\nBefore we begin, what should I call you?",
          };
        } else {
          updateContext({ userRequirement: prefills, leadStep: "COMPANY", conversationStage: "LEAD_CAPTURE" });
          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text: locale === "hi"
              ? `बहुत बढ़िया, ${sessionContext.userName}! आप किस कंपनी या संगठन का प्रतिनिधित्व करते हैं?`
              : locale === "de"
              ? `Wunderbar, ${sessionContext.userName}! Für welches Unternehmen sind Sie tätig?`
              : `Great, ${sessionContext.userName}! What company or organization do you represent?`,
          };
        }
      } else {
        botMsg = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "What area would you like to explore next?",
          options: getGreetingQuickReplies(locale, sessionContext.userName),
        };
      }

      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
      if (voiceOutputEnabled || chatbotKB?.autoReadAloud) {
        speakMessage(botMsg.id, botMsg.text);
      }
    }, 450);
  };

  // Centralized user input processing for both text and voice flows
  const processUserMessage = React.useCallback(
    (rawText: string, isVoiceTurn: boolean = false) => {
      const userText = rawText.trim();
      if (!userText) return;

      isVoiceTurnRef.current = isVoiceTurn;
      stopSpeaking();

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: "user",
        text: userText,
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      setTimeout(() => {
        let botMsg: ChatMessage;

        // STEP 1: Name Step in Progressive Lead Capture
        if (sessionContext.leadStep === "NAME") {
          const cleanName = userText.replace(/my name is|i am|iam|call me|myself|this is/gi, "").trim();
          const userName = cleanName || userText;

          setLeadFormState((prev) => ({ ...prev, name: userName }));
          updateContext({ userName, leadStep: "COMPANY" });

          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text:
              locale === "hi"
                ? `धन्यवाद, ${userName}! 🤝 आप किस कंपनी या संगठन में काम करते हैं?`
                : locale === "ar"
                ? `شكراً لك، ${userName}! 🤝 ما هي الشركة أو المؤسسة التي تمثلها؟`
                : locale === "de"
                ? `Vielen Dank, ${userName}! 🤝 Für welches Unternehmen arbeiten Sie?`
                : `Thanks, ${userName}! 🤝 What company or organization do you represent?`,
          };
        }
        // STEP 2: Company Step
        else if (sessionContext.leadStep === "COMPANY") {
          setLeadFormState((prev) => ({ ...prev, company: userText }));
          updateContext({ userCompany: userText, leadStep: "EMAIL" });

          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text:
              locale === "hi"
                ? `समझ गया। एक वरिष्ठ विशेषज्ञ द्वारा संपर्क के लिए आपका वर्क ईमेल (Work Email) क्या है?`
                : locale === "ar"
                ? `تم، ما هو أفضل بريد إلكتروني للعمل للتواصل معك؟`
                : locale === "de"
                ? `Verstanden. Welche geschäftliche E-Mail-Adresse ist am besten geeignet?`
                : `Got it. What's the best work email for an Arav specialist to reach you?`,
          };
        }
        // STEP 3: Email Step
        else if (sessionContext.leadStep === "EMAIL") {
          setLeadFormState((prev) => ({ ...prev, email: userText }));
          updateContext({ userEmail: userText, leadStep: "PHONE" });

          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text:
              locale === "hi"
                ? `धन्यवाद! और त्वरित बातचीत के लिए आपका फोन नंबर क्या है?`
                : locale === "ar"
                ? `شكراً! ما هو رقم هاتفك للتواصل السريع؟`
                : locale === "de"
                ? `Vielen Dank! Und wie lautet Ihre Telefonnummer für Rückfragen?`
                : `Thanks! What is your contact phone number?`,
          };
        }
        // STEP 4: Phone Step & Confirmation Card
        else if (sessionContext.leadStep === "PHONE") {
          const finalState = { ...leadFormState, phone: userText };
          setLeadFormState(finalState);
          updateContext({ userPhone: userText, leadStep: "CONFIRM" });

          const nameVal = finalState.name || sessionContext.userName || "Client";
          const companyVal = finalState.company || "Company";
          const emailVal = finalState.email || "Email";

          const text =
            locale === "hi"
              ? `धन्यवाद, ${nameVal}! मैंने आपकी पूछताछ की जानकारी दर्ज कर ली है:\n\n• नाम: ${nameVal}\n• कंपनी: ${companyVal}\n• ईमेल: ${emailVal}\n• फोन: ${userText}\n\nक्या आप चाहते हैं कि मैं इसे आरव विशेषज्ञों को भेजूं?`
              : locale === "ar"
              ? `شكراً ${nameVal}! لقد قمت بتسجيل بياناتك:\n\n• الاسم: ${nameVal}\n• الشركة: ${companyVal}\n• البريد: ${emailVal}\n• الهاتف: ${userText}\n\nهل ترغب في إرسال هذا الطلب لفريقنا المتخصص؟`
              : locale === "de"
              ? `Vielen Dank, ${nameVal}! Ich habe Ihre Details notiert:\n\n• Name: ${nameVal}\n• Firma: ${companyVal}\n• E-Mail: ${emailVal}\n• Telefon: ${userText}\n\nSoll ich Ihre Anfrage an das Arav-Team übermitteln?`
              : `Thanks, ${nameVal}! I've noted your enquiry details:\n\n• Name: ${nameVal}\n• Company: ${companyVal}\n• Email: ${emailVal}\n• Phone: ${userText}\n\nWould you like me to submit this enquiry to an Arav specialist now?`;

          botMsg = {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text,
            isLeadConfirm: true,
            options: [
              {
                label:
                  locale === "hi"
                    ? "पूछताछ भेजें →"
                    : locale === "ar"
                    ? "إرسال الاستفسار →"
                    : locale === "de"
                    ? "Anfrage absenden →"
                    : "Submit Enquiry →",
                action: "intent_trigger",
                payload: "confirm_submit_lead",
              },
            ],
          };
        }
        // STEP 5: Lead Submission Confirmation
        else if (userText.toLowerCase().includes("confirm_submit_lead") || sessionContext.leadStep === "CONFIRM") {
          handleLeadSubmitInternal(undefined, isVoiceTurn);
          return;
        }
        // STEP 6: Intent Matching & Natural Conversation
        else {
          const matched = findIntent(userText, locale, sessionContext);

          if (matched) {
            updateContext({
              lastIntentId: matched.intent.id,
              mentionedService: matched.detectedService || sessionContext.mentionedService,
              mentionedProduct: matched.detectedProduct || sessionContext.mentionedProduct,
            });

            const langKey = (locale === "hi" ? "hi" : locale === "de" ? "de" : locale === "ar" ? "ar" : "en") as "en" | "hi" | "de" | "ar";
            const options = matched.intent.options ? matched.intent.options[langKey] || matched.intent.options.en : undefined;

            botMsg = {
              id: `bot-${Date.now()}`,
              sender: "bot",
              text: matched.responseText,
              options,
              recommendedServiceSlug: matched.detectedService,
              recommendedProductSlug: matched.detectedProduct,
            };
          } else {
            // Dynamic Conversational Fallback with Context Memory
            const nameRef = sessionContext.userName ? `, ${sessionContext.userName}` : "";
            const fallbackText =
              chatbotKB?.fallbackResponse ||
              (locale === "hi"
                ? `मैं समझ गया${nameRef}।\n\nयह देखने के लिए कि क्या सबसे उपयुक्त होगा: क्या आप नया प्रोजेक्ट बनाना चाहते हैं, किसी मौजूदा प्रणाली को सुधारना चाहते हैं, या ग्रोथ / अनुपालन में मदद चाहते हैं?`
                : locale === "ar"
                ? `فهمت ذلك${nameRef}۔\n\nلمساعدتك في اختيار الحل الأمثل: هل ترغب في بناء مشروع جديد، تحسين نظام قائم، أم تعزيز التواجد والامتثال؟`
                : locale === "de"
                ? `Ich verstehe${nameRef}.\n\nUm die beste Lösung zu finden: Möchten Sie ein neues Projekt bauen, ein bestehendes System verbessern oder suchen Sie nach Wachstum / Compliance?`
                : `Got it${nameRef}.\n\nTo point you to the right solution: Are you looking to build something new, improve an existing system, grow search traffic, or explore compliance?`);

            botMsg = {
              id: `bot-${Date.now()}`,
              sender: "bot",
              text: fallbackText,
              options: getGreetingQuickReplies(locale, sessionContext.userName),
            };
          }
        }

        setIsTyping(false);
        setMessages((prev) => [...prev, botMsg]);

        // Two-way voice: automatically read response aloud if voice-initiated or if auto-voice is enabled
        if (isVoiceTurn || voiceOutputEnabled || chatbotKB?.autoReadAloud) {
          speakMessage(botMsg.id, botMsg.text);
        }
      }, 450);
    },
    [
      locale,
      sessionContext,
      leadFormState,
      chatbotKB,
      voiceOutputEnabled,
      speakMessage,
      stopSpeaking,
      updateContext,
      handleLeadSubmitInternal,
    ]
  );

  // Free-text user input handler & natural language processing
  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText.trim();
    setInputText("");
    processUserMessage(userText, false);
  };

  const isRtl = locale === "ar";
  const invitationText = invitation ? t(invitation.messageKey) : "";

  return (
    <>
      {/* Floating Launcher */}
      <AnimatePresence>
        {shouldShowLauncher && !isOpen && (
          <motion.div
            dir={isRtl ? "rtl" : "ltr"}
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.85, y: 18 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.88, y: 14 }
            }
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "fixed bottom-4 sm:bottom-6 z-50 flex flex-col items-end sm:flex-row sm:items-center gap-2 sm:gap-3 motion-reduce:transition-none",
              isRtl ? "left-4 sm:left-6 items-start" : "right-4 sm:right-6 items-end"
            )}
            style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
          >
            {/* Contextual Smart Invitation Bubble (Above on Mobile, Beside on Desktop) */}
            <AnimatePresence>
              {invitation && (
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 6, scale: 0.96 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-[calc(100vw-2rem)] sm:max-w-[300px] rounded-2xl bg-[#FEFAF5] dark:bg-[#1B2823] text-[#16221D] dark:text-[#FAF5EE] border border-[#f15e1c]/45 shadow-[0_14px_34px_-10px_rgba(22,34,29,0.22)] p-2.5 sm:px-3.5 sm:py-2.5 flex items-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={handleOpen}
                    className="flex items-center gap-2.5 text-start cursor-pointer group min-w-0 flex-1"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-xl bg-[#f15e1c] text-white flex items-center justify-center shadow-xs">
                      <Bot className="w-4 h-4" />
                    </span>
                    <span className="text-xs sm:text-[13px] font-semibold leading-snug text-[#16221D] dark:text-[#FAF5EE] group-hover:text-[#f15e1c] transition-colors">
                      {invitationText}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={dismissInvitation}
                    aria-label={t("invitationDismissAria")}
                    className="shrink-0 min-w-[28px] min-h-[28px] flex items-center justify-center text-[#7A6A5F] hover:text-[#f15e1c] hover:bg-[#f15e1c]/10 cursor-pointer rounded-full transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quiet Desktop Pill Badge when no active invitation */}
            {!invitation && (
              <button
                type="button"
                onClick={handleOpen}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#0a0a0a] text-[#3A2E27] dark:text-[#FAF5EE] text-xs sm:text-sm font-semibold border border-[#EFE2D6] dark:border-[#1f1f1f] shadow-xl hover:shadow-2xl hover:border-[#f15e1c] dark:hover:border-[#f15e1c] transition-all duration-200 cursor-pointer"
              >
                <span>{t("launcherPill")}</span>
                <span className="text-sm">👋</span>
              </button>
            )}

            {/* Circular Launcher Button */}
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              animate={
                isAttentionPulse && !shouldReduceMotion
                  ? { scale: [1, 1.06, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f15e1c] text-white flex items-center justify-center shadow-2xl shadow-[#f15e1c]/40 hover:bg-[#d4581f] transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#f15e1c] focus:ring-offset-2 shrink-0"
              aria-label="Open Arav Assistant Chat"
            >
              {/* Subtle ambient idle glow + attention pulse */}
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 rounded-full bg-[#f15e1c]/35 pointer-events-none",
                    isAttentionPulse ? "animate-ping" : "animate-pulse opacity-40"
                  )}
                />
              )}
              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 fill-current relative z-10" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#2e936f] text-white text-[11px] font-bold flex items-center justify-center border-2 border-white dark:border-[#16221d] shadow-xs z-10">
                1
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            data-arav-chatbot="true"
            role="dialog"
            aria-label={t("headerTitle")}
            dir={isRtl ? "rtl" : "ltr"}
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
            className={cn(
              "fixed bottom-4 sm:bottom-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[420px] h-[min(560px,calc(100dvh-5rem))] rounded-3xl bg-[#FFFDF9] dark:bg-[#16221d] border border-[#EFE2D6] dark:border-[#1f1f1f] shadow-2xl flex flex-col overflow-hidden",
              isRtl ? "left-3 sm:left-6" : "right-3 sm:right-6"
            )}
          >
          {/* Header */}
          <div className="bg-[#FBF3EA] dark:bg-[#0a0a0a] border-b border-[#EFE2D6] dark:border-[#1f1f1f] px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-[#f15e1c] text-white flex items-center justify-center shadow-md shadow-[#f15e1c]/20">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display text-[#3A2E27] dark:text-[#FAF5EE]">
                  {t("headerTitle") || "Arav Strategy & AI Consultant"}
                </h4>
                <div className="flex items-center gap-1.5 text-[11px] text-[#7A6A5F] dark:text-[#B8ACA0]">
                  <span className="w-2 h-2 rounded-full bg-[#2e936f]" />
                  <span>{t("onlineStatus") || "Online"}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Voice Output Toggle */}
              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) {
                    stopSpeaking();
                  }
                  setVoiceOutputEnabled((prev) => !prev);
                }}
                className={cn(
                  "p-1.5 rounded-xl transition-all cursor-pointer",
                  voiceOutputEnabled
                    ? "text-[#2e936f] bg-[#2e936f]/15 hover:bg-[#2e936f]/25"
                    : "text-[#7A6A5F] dark:text-[#B8ACA0] hover:text-[#3A2E27] dark:hover:text-[#FAF5EE] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                )}
                title={
                  voiceOutputEnabled
                    ? locale === "hi"
                      ? "वॉइस उत्तर सक्रिय हैं (म्यूट करने के लिए क्लिक करें)"
                      : locale === "ar"
                      ? "الردود الصوتية مفعلة (انقر لكتم الصوت)"
                      : "Voice replies enabled (Click to mute)"
                    : locale === "hi"
                    ? "सभी संदेशों के लिए वॉइस उत्तर सक्षम करें"
                    : locale === "ar"
                    ? "تفعيل الردود الصوتية لكافة الرسائل"
                    : "Enable voice replies for all messages"
                }
                aria-label="Toggle voice output"
              >
                {voiceOutputEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Minimize Window */}
              <button
                type="button"
                onClick={handleMinimize}
                className="text-[#7A6A5F] dark:text-[#B8ACA0] hover:text-[#3A2E27] dark:hover:text-[#FAF5EE] p-1.5 rounded-xl hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616] cursor-pointer"
                aria-label="Minimize Chat Window"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm font-sans">
            {messages.map((msg) => {
              const serviceCard = msg.recommendedServiceSlug ? serviceCardsData[msg.recommendedServiceSlug] : undefined;
              const productCard = msg.recommendedProductSlug ? productCardsData[msg.recommendedProductSlug] : undefined;

              return (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col",
                    msg.sender === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl p-3.5 leading-relaxed",
                      msg.sender === "user"
                        ? "bg-[#f15e1c] text-white rounded-br-xs font-medium shadow-xs"
                        : "bg-[#FBF3EA] dark:bg-[#0a0a0a] text-[#3A2E27] dark:text-[#FAF5EE] border border-[#EFE2D6] dark:border-[#1f1f1f] rounded-bl-xs whitespace-pre-line font-medium"
                    )}
                  >
                    {msg.text}

                    {/* Compact In-Chat Service Recommendation Card */}
                    {serviceCard && (
                      <div className="mt-3 p-3 rounded-xl bg-white dark:bg-[#161310] border border-[#EFE2D6] dark:border-[#222222] shadow-sm space-y-2">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold font-mono text-[#f15e1c]">
                          <Sparkles className="w-3 h-3" />
                          <span>RECOMMENDED SERVICE</span>
                        </div>
                        <h5 className="text-xs font-bold text-[#3A2E27] dark:text-[#FAF5EE]">
                          {serviceCard.title}
                        </h5>
                        <p className="text-[11px] text-[#7A6A5F] dark:text-[#B8ACA0] leading-snug">
                          {serviceCard.tagline}
                        </p>
                        <ul className="space-y-1 text-[11px] text-[#3A2E27] dark:text-[#EAE2D9]">
                          {serviceCard.capabilities.slice(0, 3).map((cap, cIdx) => (
                            <li key={cIdx} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2e936f] shrink-0" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-2 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => router.push(serviceCard.route)}
                            className="text-[11px] px-3 py-1.5 rounded-lg bg-[#f15e1c] text-white font-bold hover:bg-[#d4581f] transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <span>Explore Service</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOptionClick({ label: `Talk to ${serviceCard.title} Expert`, action: "progressive_lead", payload: serviceCard.title })}
                            className="text-[11px] px-3 py-1.5 rounded-lg bg-[#2e936f] text-white font-bold hover:bg-[#25775a] transition-all cursor-pointer"
                          >
                            Talk to Expert
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Compact In-Chat Product Card */}
                    {productCard && (
                      <div className="mt-3 p-3 rounded-xl bg-white dark:bg-[#161310] border border-[#EFE2D6] dark:border-[#222222] shadow-sm space-y-2">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold font-mono text-[#2e936f]">
                          <Sparkles className="w-3 h-3" />
                          <span>ARAV PRODUCT PLATFORM</span>
                        </div>
                        <h5 className="text-xs font-bold text-[#3A2E27] dark:text-[#FAF5EE]">
                          {productCard.name} ({productCard.domain || ""})
                        </h5>
                        <p className="text-[11px] text-[#7A6A5F] dark:text-[#B8ACA0] leading-snug">
                          {productCard.description}
                        </p>
                        <div className="pt-1 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => router.push(productCard.route)}
                            className="text-[11px] px-3 py-1.5 rounded-lg bg-[#2e936f] text-white font-bold hover:bg-[#25775a] transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <span>View Platform Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          {productCard.externalUrl && (
                            <a
                              href={productCard.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] px-3 py-1.5 rounded-lg border border-[#EFE2D6] dark:border-[#222222] text-[#3A2E27] dark:text-[#FAF5EE] hover:border-[#f15e1c] transition-all flex items-center gap-1"
                            >
                              <span>Visit Site</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Read Aloud Toggle Button */}
                  {msg.sender === "bot" && (
                    <button
                      type="button"
                      onClick={() => toggleReadAloud(msg.id, msg.text)}
                      className="mt-1 flex items-center gap-1 text-[10px] font-mono text-[#7A6A5F] dark:text-[#B8ACA0] hover:text-[#f15e1c] transition-colors cursor-pointer"
                      title="Read Aloud"
                    >
                      {speakingMsgId === msg.id ? (
                        <>
                          <VolumeX className="w-3 h-3 text-[#f15e1c] animate-pulse" />
                          <span className="text-[#f15e1c] font-bold">Stop Speaking</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3 h-3 text-[#2e936f]" />
                          <span>🔊 Read Aloud</span>
                        </>
                      )}
                    </button>
                  )}

                  {/* Option Quick Reply Chips (Max 2-4 chips) */}
                  {msg.options && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                      {msg.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleOptionClick(opt)}
                          className={cn(
                            "text-[11px] px-3 py-1.5 rounded-xl border font-semibold transition-all duration-200 text-left cursor-pointer flex items-center gap-1 shadow-2xs",
                            opt.route || opt.action === "show_service_link"
                              ? "bg-[#f15e1c] text-white border-[#f15e1c] hover:bg-[#d4581f] hover:scale-[1.02]"
                              : "bg-white dark:bg-[#0a0a0a] border-[#EFE2D6] dark:border-[#1f1f1f] hover:border-[#f15e1c] text-[#3A2E27] dark:text-[#FAF5EE] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                          )}
                        >
                          <span>{opt.label}</span>
                          {(opt.route || opt.action === "show_service_link") && <ExternalLink className="w-3 h-3 ml-0.5 shrink-0" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 p-2.5 px-3.5 rounded-2xl bg-[#FBF3EA] dark:bg-[#0a0a0a] border border-[#EFE2D6] dark:border-[#1f1f1f] w-max text-xs text-[#7A6A5F] dark:text-[#B8ACA0]">
                <Bot className="w-4 h-4 text-[#f15e1c] animate-bounce" />
                <span className="font-mono text-[11px] font-medium">Arav Consultant is thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Voice Listening Overlay */}
          {isListening && (
            <div className="px-4 py-2 bg-[#f15e1c] text-white text-[11px] font-mono font-bold flex items-center justify-between animate-pulse">
              <span>🎙️ {locale === "hi" ? "सुन रहे हैं... अपना प्रश्न बोलें" : locale === "ar" ? "جاري الاستماع... تحدث الآن" : locale === "de" ? "Zuhören... Sprechen Sie jetzt" : "Listening... Speak your requirement"}</span>
              <button type="button" onClick={cancelListening} className="underline text-xs cursor-pointer">
                {locale === "hi" ? "रद्द करें" : locale === "ar" ? "إلغاء" : "Cancel"}
              </button>
            </div>
          )}

          {/* Voice Speaking Indicator Banner & Stop Speaking Control */}
          {isSpeaking && !isListening && (
            <div className="px-4 py-2 bg-[#2e936f]/15 border-t border-[#2e936f]/30 text-[#16221d] dark:text-[#FAF5EE] text-[11px] font-mono font-bold flex items-center justify-between animate-in fade-in duration-150">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#2e936f] animate-pulse shrink-0" />
                <span>
                  {locale === "hi"
                    ? "आरव सहायक बोल रहा है..."
                    : locale === "ar"
                    ? "المساعد يتحدث الآن..."
                    : locale === "de"
                    ? "Arav Assistent spricht..."
                    : "Arav Assistant is speaking..."}
                </span>
              </div>
              <button
                type="button"
                onClick={stopSpeaking}
                className="px-2.5 py-1 rounded-lg bg-[#f15e1c] text-white text-[10px] font-bold hover:bg-[#d4581f] transition-all flex items-center gap-1 cursor-pointer shrink-0 shadow-xs"
                aria-label="Stop speaking"
              >
                <Square className="w-2.5 h-2.5 fill-current" />
                <span>{locale === "hi" ? "रोकें" : locale === "ar" ? "إيقاف" : "Stop Speaking"}</span>
              </button>
            </div>
          )}

          {/* Voice Warning Status */}
          {voiceStatusMsg && !isListening && !isSpeaking && (
            <div role="status" className="px-4 py-2 bg-[#fab60a]/15 border-t border-[#fab60a]/30 text-[#3A2E27] dark:text-[#ffec69] text-[11px] font-mono font-bold flex items-center justify-between">
              <span>{voiceStatusMsg}</span>
              <button type="button" onClick={() => setVoiceStatusMsg(null)} aria-label="Dismiss" className="text-xs font-extrabold ml-2">✕</button>
            </div>
          )}

          {/* Bottom Chat Input Bar */}
          <form
            onSubmit={handleCustomSend}
            className="p-3 border-t border-[#EFE2D6] dark:border-[#1f1f1f] bg-[#FBF3EA] dark:bg-[#0a0a0a] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={isListening ? "Listening to your voice..." : t("inputPlaceholder") || "Ask anything or type your answer..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-[#EFE2D6] dark:border-[#1f1f1f] bg-white dark:bg-[#161310] text-[#3A2E27] dark:text-[#FAF5EE] focus:outline-none focus:ring-1 focus:ring-[#f15e1c]"
            />
            {/* Voice Microphone Button */}
            <button
              type="button"
              onClick={toggleListening}
              aria-pressed={isListening}
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f15e1c]",
                isListening
                  ? "bg-[#f15e1c] text-white animate-pulse shadow-[#f15e1c]/40 ring-2 ring-[#fab60a]"
                  : "bg-white dark:bg-[#161310] border border-[#EFE2D6] dark:border-[#1f1f1f] text-[#f15e1c] hover:bg-[#FCE3D3]/40"
              )}
              aria-label={isListening ? t("micStopAriaLabel") : t("micStartAriaLabel")}
              title={isListening ? t("micStopTitle") : t("micStartTitle")}
            >
              <Mic className={cn("w-4 h-4", isListening && "animate-bounce")} />
            </button>
            <button
              type="submit"
              className="w-9 h-9 rounded-xl bg-[#f15e1c] text-white flex items-center justify-center hover:bg-[#d4581f] transition-colors shrink-0 cursor-pointer shadow-xs"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
