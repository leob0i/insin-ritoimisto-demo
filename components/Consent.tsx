"use client";
import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import { GA_ID, loadAnalytics } from "@/lib/analytics";
import type { Lang } from "@/lib/i18n";

const KEY = "analytics-consent";

/** Näkyy vain, kun Google Analytics -tunnus on asetettu. Demossa kysymystä ei siis tule. */
export function Consent({ lang }: { lang: Lang }) {
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    if (!GA_ID) return;
    const v = localStorage.getItem(KEY);
    if (v === "yes") loadAnalytics();
    else if (!v) setAsk(true);
  }, []);
  if (!ask) return null;
  const answer = (v: "yes" | "no") => { localStorage.setItem(KEY, v); setAsk(false); if (v === "yes") loadAnalytics(); };
  return (
    <div role="region" aria-label={ui.consent[lang]} className="on-dark fixed inset-x-4 bottom-4 z-50 flex flex-wrap items-center gap-x-6 gap-y-3 bg-teras p-5 text-white sm:left-auto sm:max-w-xl">
      <p className="basis-full">{ui.consent[lang]}</p>
      <button type="button" onClick={() => answer("yes")} className="min-h-11 bg-white px-5 font-medium text-teras">{ui.accept[lang]}</button>
      <button type="button" onClick={() => answer("no")} className="min-h-11 border border-white px-5 font-medium">{ui.decline[lang]}</button>
    </div>
  );
}
