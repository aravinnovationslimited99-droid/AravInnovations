export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-B8MS6WVV0L";

export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID || "1257347212917181";

export type AnalyticsEvent =
  | { type: "page_view"; page_location?: string; page_path?: string; page_title?: string; locale?: string; path?: string; title?: string }
  | { type: "form_start"; source: string; locale?: string }
  | { type: "generate_lead"; source: string; service?: string; locale?: string }
  | { type: "click_email"; location: string; locale?: string }
  | { type: "click_whatsapp"; location: string; locale?: string }
  | { type: "click_phone"; region?: string; location: string; locale?: string }
  | { type: "book_consultation"; source: string; locale?: string }
  | { type: "product_click"; product: string; target_url: string; locale?: string }
  | { type: "service_inquiry"; service?: string; source?: string; locale?: string }
  | { type: "service_view"; serviceSlug: string; serviceTitle: string }
  | { type: "cta_click"; label: string; location: string; targetUrl?: string }
  | { type: "case_study_view"; caseStudySlug: string; title: string }
  | { type: "contact_started"; source: string }
  | { type: "contact_submitted"; service?: string; company?: string }
  | { type: "form_submit_success"; source: string }
  | { type: "chatbot_started" }
  | { type: "chatbot_invitation_shown"; trigger: string; context: string }
  | { type: "chatbot_invitation_dismissed"; trigger: string; context: string }
  | { type: "chatbot_launcher_clicked"; hadInvitation: boolean; context: string }
  | { type: "chatbot_quick_action"; label: string }
  | { type: "chatbot_lead"; intent: string; service?: string }
  | { type: "resource_requested"; resourceName: string }
  | { type: "phone_click"; region: string; location: string }
  | { type: "call_click"; location: string; region?: string }
  | { type: "whatsapp_click"; location: string }
  | { type: "book_call"; source: string }
  | { type: "career_application"; role: string };

type WindowWithTracking = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

export function trackMetaEvent(
  eventName: "PageView" | "Lead",
  params?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined") return;
  const win = window as WindowWithTracking;
  if (typeof win.fbq === "function") {
    if (params) {
      win.fbq("track", eventName, params);
    } else {
      win.fbq("track", eventName);
    }
  }
}

export function trackEvent(event: AnalyticsEvent) {
  if (typeof window === "undefined") return;

  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics Event: ${event.type}]`, event);
  }

  const win = window as WindowWithTracking;
  const { type, ...payload } = event;

  if (typeof win.gtag === "function") {
    win.gtag("event", type, payload);
  } else if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push(event);
  }
}
