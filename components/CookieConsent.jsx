"use client";

import { useEffect } from "react";
import * as CC from "vanilla-cookieconsent";

const GA_ID = "G-1P7JYTWSWK";

// GA4 loads only after the visitor accepts analytics: without consent nothing goes to Google.
// Ad signals stay denied. Withdrawing consent denies analytics and autoClear removes the _ga cookies.
function loadGA() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function applyConsent() {
  const ok = CC.acceptedCategory("analytics");
  if (typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: ok ? "granted" : "denied" });
  else if (ok) loadGA();
}

export default function CookieConsent() {
  useEffect(() => {
    CC.run({
      guiOptions: {
        consentModal: { layout: "box", position: "bottom left", equalWeightButtons: true },
        preferencesModal: { layout: "box" },
      },
      categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: { autoClear: { cookies: [{ name: /^_ga/ }] } },
      },
      language: {
        default: "en",
        translations: {
          en: {
            consentModal: {
              title: "Cookies",
              description: "With your consent we use Google Analytics to see which pages people read. Nothing else tracks you here.",
              acceptAllBtn: "Accept",
              acceptNecessaryBtn: "Decline",
              showPreferencesBtn: "Settings",
              footer: '<a href="/privacy/">Privacy</a>',
            },
            preferencesModal: {
              title: "Cookie settings",
              acceptAllBtn: "Accept all",
              acceptNecessaryBtn: "Decline all",
              savePreferencesBtn: "Save",
              closeIconLabel: "Close",
              sections: [
                { title: "Necessary", description: "Only remembers your cookie choice. Cannot be turned off.", linkedCategory: "necessary" },
                { title: "Analytics", description: "Google Analytics counts which pages are visited, so we know what is useful. Sets _ga cookies.", linkedCategory: "analytics" },
                { title: "More", description: 'See the <a href="/privacy/">privacy page</a>.' },
              ],
            },
          },
        },
      },
      onFirstConsent: applyConsent,
      onConsent: applyConsent,
      onChange: applyConsent,
    });
  }, []);

  return (
    <button type="button" className="cc-revisit" aria-label="Cookies: change settings" onClick={() => CC.showPreferences()}>
      Cookies
    </button>
  );
}
