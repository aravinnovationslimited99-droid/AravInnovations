"use client";

import * as React from "react";
import { trackEvent } from "@/lib/analytics";

export type InvitationContext =
  | "initial"
  | "hero"
  | "services"
  | "products"
  | "industries"
  | "caseStudies"
  | "careers"
  | "contact"
  | "deepScroll";

export type InvitationTrigger =
  | "initial_3s"
  | "scroll_pause"
  | "section_dwell"
  | "deep_scroll";

export interface ActiveInvitation {
  context: InvitationContext;
  trigger: InvitationTrigger;
  messageKey: string;
}

const SESSION_DISMISSED_KEY = "arav_chat_inv_dismissed";
const SESSION_COUNT_KEY = "arav_chat_inv_count";
const SESSION_LAST_TS_KEY = "arav_chat_last_inv_ts";
const SESSION_INTERACTED_KEY = "arav_chat_interacted";

const MAX_INVITATIONS_PER_SESSION = 3;
const COOLDOWN_MS = 35_000;
const INITIAL_DELAY_MS = 3_000;
const SCROLL_PAUSE_MS = 2_500;
const SECTION_DWELL_MS = 7_000;
const AUTO_COLLAPSE_MS = 8_500;

function isUserTypingOrInModal(): boolean {
  if (typeof document === "undefined") return false;
  const active = document.activeElement;
  if (active) {
    const tag = active.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      (active as HTMLElement).isContentEditable
    ) {
      return true;
    }
  }
  const openModal = document.querySelector(
    '[role="dialog"]:not([data-arav-chatbot="true"])'
  );
  return Boolean(openModal);
}

function getRouteContext(pathname: string | null): InvitationContext {
  if (!pathname) return "hero";
  if (pathname.includes("/services")) return "services";
  if (pathname.includes("/products")) return "products";
  if (pathname.includes("/industries")) return "industries";
  if (pathname.includes("/case-studies")) return "caseStudies";
  if (pathname.includes("/careers")) return "careers";
  if (pathname.includes("/contact")) return "contact";
  return "hero";
}

function contextToMessageKey(context: InvitationContext): string {
  switch (context) {
    case "services":
      return "invitationServices";
    case "products":
      return "invitationProducts";
    case "industries":
      return "invitationIndustries";
    case "caseStudies":
      return "invitationCaseStudies";
    case "careers":
      return "invitationCareers";
    case "contact":
      return "invitationContact";
    case "deepScroll":
      return "invitationDeepScroll";
    case "hero":
      return "invitationHero";
    case "initial":
    default: {
      const idx = Math.floor((Date.now() / 60000) % 3) + 1;
      return `invitationInitial${idx}`;
    }
  }
}

export function useChatbotAttention({
  isOpen,
  isMasterOn,
  shouldShowLauncher,
  pathname,
}: {
  isOpen: boolean;
  isMasterOn: boolean;
  shouldShowLauncher: boolean;
  pathname: string | null;
}) {
  const [invitation, setInvitation] = React.useState<ActiveInvitation | null>(null);
  const [isAttentionPulse, setIsAttentionPulse] = React.useState(false);

  const activeSectionRef = React.useRef<InvitationContext>(getRouteContext(pathname));
  const isActivelyScrollingRef = React.useRef(false);
  const lastScrollYRef = React.useRef(0);
  const scrollPauseTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionDwellTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoCollapseTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentInvitationRef = React.useRef<ActiveInvitation | null>(null);

  currentInvitationRef.current = invitation;

  const clearAllTimers = React.useCallback(() => {
    if (scrollPauseTimerRef.current) clearTimeout(scrollPauseTimerRef.current);
    if (sectionDwellTimerRef.current) clearTimeout(sectionDwellTimerRef.current);
    if (initialTimerRef.current) clearTimeout(initialTimerRef.current);
    if (autoCollapseTimerRef.current) clearTimeout(autoCollapseTimerRef.current);
  }, []);

  const canShowProactiveInvitation = React.useCallback((): boolean => {
    if (typeof window === "undefined") return false;
    if (!isMasterOn || !shouldShowLauncher || isOpen) return false;
    if (document.hidden) return false;
    if (currentInvitationRef.current) return false;
    if (isActivelyScrollingRef.current) return false;
    if (isUserTypingOrInModal()) return false;

    try {
      if (sessionStorage.getItem(SESSION_DISMISSED_KEY) === "true") return false;
      if (sessionStorage.getItem(SESSION_INTERACTED_KEY) === "true") return false;
      const count = Number(sessionStorage.getItem(SESSION_COUNT_KEY) || "0");
      if (count >= MAX_INVITATIONS_PER_SESSION) return false;
      const lastTs = Number(sessionStorage.getItem(SESSION_LAST_TS_KEY) || "0");
      if (lastTs > 0 && Date.now() - lastTs < COOLDOWN_MS) return false;
    } catch {
      return false;
    }

    return true;
  }, [isMasterOn, shouldShowLauncher, isOpen]);

  const showInvitation = React.useCallback(
    (context: InvitationContext, trigger: InvitationTrigger) => {
      if (!canShowProactiveInvitation()) return;

      const next: ActiveInvitation = {
        context,
        trigger,
        messageKey: contextToMessageKey(context),
      };

      try {
        const prevCount = Number(sessionStorage.getItem(SESSION_COUNT_KEY) || "0");
        sessionStorage.setItem(SESSION_COUNT_KEY, String(prevCount + 1));
        sessionStorage.setItem(SESSION_LAST_TS_KEY, String(Date.now()));
      } catch {
        // ignore
      }

      setInvitation(next);
      setIsAttentionPulse(true);
      trackEvent({
        type: "chatbot_invitation_shown",
        trigger,
        context,
      });

      if (autoCollapseTimerRef.current) clearTimeout(autoCollapseTimerRef.current);
      autoCollapseTimerRef.current = setTimeout(() => {
        setInvitation(null);
        setIsAttentionPulse(false);
      }, AUTO_COLLAPSE_MS);
    },
    [canShowProactiveInvitation]
  );

  const dismissInvitation = React.useCallback(() => {
    const active = currentInvitationRef.current;
    if (active) {
      trackEvent({
        type: "chatbot_invitation_dismissed",
        trigger: active.trigger,
        context: active.context,
      });
    }
    setInvitation(null);
    setIsAttentionPulse(false);
    if (autoCollapseTimerRef.current) clearTimeout(autoCollapseTimerRef.current);
    try {
      sessionStorage.setItem(SESSION_DISMISSED_KEY, "true");
    } catch {
      // ignore
    }
  }, []);

  const markInteracted = React.useCallback(() => {
    setInvitation(null);
    setIsAttentionPulse(false);
    clearAllTimers();
    try {
      sessionStorage.setItem(SESSION_INTERACTED_KEY, "true");
    } catch {
      // ignore
    }
  }, [clearAllTimers]);

  // Update route context on navigation without resetting cooldowns
  React.useEffect(() => {
    activeSectionRef.current = getRouteContext(pathname);
  }, [pathname]);

  // Clear timers & invitations when chat opens or tab hides
  React.useEffect(() => {
    if (isOpen) {
      markInteracted();
    }
  }, [isOpen, markInteracted]);

  React.useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        clearAllTimers();
        setInvitation(null);
        setIsAttentionPulse(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [clearAllTimers]);

  // Trigger 0: Initial ~3s welcome invitation on first visit
  React.useEffect(() => {
    if (!isMasterOn || !shouldShowLauncher || isOpen) return;

    try {
      const count = Number(sessionStorage.getItem(SESSION_COUNT_KEY) || "0");
      if (count > 0) return;
    } catch {
      return;
    }

    initialTimerRef.current = setTimeout(() => {
      showInvitation("initial", "initial_3s");
    }, INITIAL_DELAY_MS);

    return () => {
      if (initialTimerRef.current) clearTimeout(initialTimerRef.current);
    };
  }, [isMasterOn, shouldShowLauncher, isOpen, showInvitation]);

  // Trigger A (Scroll pause 2.5s) & Trigger C (Deep scroll 62%+)
  React.useEffect(() => {
    if (typeof window === "undefined" || !isMasterOn || !shouldShowLauncher || isOpen) {
      return;
    }

    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollYRef.current);
      if (delta < 28) return; // Ignore tiny micro-scrolls
      lastScrollYRef.current = window.scrollY;

      isActivelyScrollingRef.current = true;
      if (scrollPauseTimerRef.current) clearTimeout(scrollPauseTimerRef.current);
      if (sectionDwellTimerRef.current) clearTimeout(sectionDwellTimerRef.current);

      scrollPauseTimerRef.current = setTimeout(() => {
        isActivelyScrollingRef.current = false;

        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const depth = docHeight > 0 ? window.scrollY / docHeight : 0;

        if (depth >= 0.62) {
          showInvitation("deepScroll", "deep_scroll");
          return;
        }

        const ctx = activeSectionRef.current;
        showInvitation(ctx, "scroll_pause");

        // Trigger B: Section dwell (~7s after stopping in a section)
        sectionDwellTimerRef.current = setTimeout(() => {
          showInvitation(activeSectionRef.current, "section_dwell");
        }, SECTION_DWELL_MS - SCROLL_PAUSE_MS);
      }, SCROLL_PAUSE_MS);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollPauseTimerRef.current) clearTimeout(scrollPauseTimerRef.current);
      if (sectionDwellTimerRef.current) clearTimeout(sectionDwellTimerRef.current);
    };
  }, [isMasterOn, shouldShowLauncher, isOpen, showInvitation]);

  // Observe key homepage sections via IntersectionObserver
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const sectionMapping: Array<{ selector: string; context: InvitationContext }> = [
      { selector: "#services", context: "services" },
      { selector: "#proof", context: "caseStudies" },
      { selector: "#process", context: "hero" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = sectionMapping.find(
              (m) => entry.target.matches(m.selector)
            );
            if (matched) {
              activeSectionRef.current = matched.context;
            }
          }
        }
      },
      { threshold: 0.35 }
    );

    for (const item of sectionMapping) {
      const el = document.querySelector(item.selector);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return {
    invitation,
    isAttentionPulse,
    dismissInvitation,
    markInteracted,
    activeContext: activeSectionRef.current,
  };
}
