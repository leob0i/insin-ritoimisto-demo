/**
 * Google Analytics 4 ja Google Ads. Mitään ei ladata, ennen kuin tunnukset on
 * asetettu ympäristömuuttujiin ja kävijä on hyväksynyt mittauksen.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
/** Muoto AW-123456789/AbCdEf */
export const ADS_CONVERSION = process.env.NEXT_PUBLIC_ADS_CONVERSION;

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag }
}

export function loadAnalytics() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = [];
  // gtag tarvitsee nimenomaan arguments-olion
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  if (ADS_CONVERSION) window.gtag("config", ADS_CONVERSION.split("/")[0]);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(s);
}

/** Kutsutaan, kun tarjouspyyntö on lähetetty onnistuneesti. */
export function trackLead(service: string) {
  window.gtag?.("event", "generate_lead", { service });
  if (ADS_CONVERSION) window.gtag?.("event", "conversion", { send_to: ADS_CONVERSION });
}
