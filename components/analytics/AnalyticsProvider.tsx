"use client";

import * as React from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import {
  GA_MEASUREMENT_ID,
  META_PIXEL_ID,
  trackEvent,
  trackMetaEvent,
} from "@/lib/analytics";

type WindowWithTracking = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

function getLocaleFromPath(pathname: string): string {
  const seg = pathname.split("/")[1];
  if (["en", "hi", "ar", "de", "fr", "es"].includes(seg)) {
    return seg;
  }
  return "en";
}

function applyConsent(status: "accepted" | "declined") {
  if (typeof window === "undefined") return;
  const win = window as WindowWithTracking;
  const state = status === "accepted" ? "granted" : "denied";

  if (typeof win.gtag === "function") {
    win.gtag("consent", "update", {
      analytics_storage: state,
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    });
  }

  if (typeof win.fbq === "function") {
    win.fbq("consent", status === "accepted" ? "grant" : "revoke");
  }
}

export function AnalyticsProvider() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const lastTrackedUrl = React.useRef<string>("");

  // Sync consent changes dispatched by CookieConsent banner
  React.useEffect(() => {
    const handleConsentChange = (e: Event) => {
      const detail = (e as CustomEvent<{ status?: "accepted" | "declined" }>).detail;
      if (detail?.status === "accepted" || detail?.status === "declined") {
        applyConsent(detail.status);
      }
    };

    window.addEventListener("arav_cookie_consent_change", handleConsentChange);
    return () => {
      window.removeEventListener("arav_cookie_consent_change", handleConsentChange);
    };
  }, []);

  // Track PageView on direct load and client-side App Router navigation (deduplicated)
  React.useEffect(() => {
    const qs = searchParams?.toString();
    const url = qs ? `${pathname}?${qs}` : pathname;
    if (lastTrackedUrl.current === url) return;
    lastTrackedUrl.current = url;

    const locale = getLocaleFromPath(pathname);
    trackEvent({
      type: "page_view",
      page_path: url,
      page_location: window.location.href,
      page_title: document.title,
      locale,
    });
    trackMetaEvent("PageView");
  }, [pathname, searchParams]);

  // Delegated click listener for email, phone, WhatsApp, and product external links
  React.useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const locale = getLocaleFromPath(window.location.pathname);

      if (href.startsWith("mailto:")) {
        trackEvent({ type: "click_email", location: window.location.pathname, locale });
      } else if (href.startsWith("tel:")) {
        trackEvent({ type: "click_phone", location: window.location.pathname, locale });
      } else if (href.includes("whatsapp.com") || href.includes("wa.me")) {
        trackEvent({ type: "click_whatsapp", location: window.location.pathname, locale });
      } else if (href.includes("omnigrc.co")) {
        trackEvent({ type: "product_click", product: "OMNiGRC", target_url: href, locale });
      } else if (href.includes("getastrav.com")) {
        trackEvent({ type: "product_click", product: "Astrav", target_url: href, locale });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      {/* Google Consent Mode v2 + GA4 (gtag.js) */}
      <Script id="google-consent-init" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          var _aravConsent = null;
          try { _aravConsent = localStorage.getItem('arav_cookie_consent'); } catch (e) {}
          var _aravState = _aravConsent === 'accepted' ? 'granted' : 'denied';
          gtag('consent', 'default', {
            analytics_storage: _aravState,
            ad_storage: _aravState,
            ad_user_data: _aravState,
            ad_personalization: _aravState,
            wait_for_update: 500
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-config" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
        `}
      </Script>

      {/* Meta Pixel (single base initialization, respects consent) */}
      <Script id="meta-pixel-init" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          var _aravFbConsent = null;
          try { _aravFbConsent = localStorage.getItem('arav_cookie_consent'); } catch (e) {}
          fbq('consent', _aravFbConsent === 'accepted' ? 'grant' : 'revoke');
          fbq('init', '${META_PIXEL_ID}');
        `}
      </Script>
    </>
  );
}
