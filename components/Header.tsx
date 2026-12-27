"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { href, langName, langs, pageFromSlug, type Lang, type PageKey } from "@/lib/i18n";
import { company } from "@/lib/site";
import { Mark } from "./Logo";

const nav: Exclude<PageKey, "quote">[] = ["services", "projects", "office"];

/** Sama sivu toisella kielellä, myös yksittäinen kohdesivu. */
function translate(path: string, from: Lang, to: Lang) {
  const [, , slug, id] = path.split("/");
  const page = slug ? pageFromSlug(from, slug) : undefined;
  if (!page) return href(to);
  const project = id && projects.find((p) => p.slug[from] === id);
  return href(to, page, project ? `/${project.slug[to]}` : "");
}

export function Header({ lang }: { lang: Lang }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  const languages = (
    <ul aria-label={ui.language[lang]} className="flex">
      {langs.map((l) => (
        <li key={l}>
          <Link href={translate(path, lang, l)} hrefLang={l} lang={l} aria-label={langName[l]} aria-current={l === lang ? "true" : undefined}
            className={`grid min-h-11 min-w-10 place-items-center px-2 text-base ${l === lang ? "bg-teras font-medium text-white" : "underline-offset-4 hover:underline"}`}>
            <span className="xl:hidden">{l === "fi" ? "FI" : l === "en" ? "EN" : "SV"}</span>
            <span className="max-xl:hidden">{langName[l]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="relative z-40 bg-utu">
      <div className="wrap flex min-h-20 items-center gap-x-8 gap-y-2 lg:min-h-24">
        <Link href={href(lang)} aria-label={`${company.name}, ${ui.home[lang]}`} className="mr-auto flex items-center gap-3 py-2">
          <Mark className="h-9 shrink-0 text-monja lg:h-10" />
          <span className="text-[1.05rem] leading-[1.1] font-medium lg:text-[1.2rem]">
            {company.name.split(" ")[0]}<br />{company.name.split(" ").slice(1).join(" ")}
          </span>
        </Link>
        <nav aria-label={ui.main[lang]} className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((k) => {
              const on = path.startsWith(href(lang, k));
              return (
                <li key={k}>
                  <Link href={href(lang, k)} aria-current={on ? "page" : undefined}
                    className={`flex min-h-11 items-center decoration-monja decoration-2 underline-offset-8 hover:underline ${on ? "underline" : ""}`}>{ui[k][lang]}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="max-sm:hidden">{languages}</div>
        <Link href={href(lang, "quote")} className="btn max-lg:hidden">{ui.quote[lang]}</Link>
        <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="valikko" className="min-h-11 bg-teras px-4 font-medium text-white lg:hidden">
          {menu ? ui.close[lang] : ui.menu[lang]}
        </button>
      </div>
      <div className="wrap pb-2 sm:hidden"><div className="-ml-2">{languages}</div></div>
      {menu && (
        <nav id="valikko" aria-label={ui.main[lang]} className="absolute inset-x-0 top-full bg-white shadow-[0_24px_40px_-20px_rgb(16_38_47/0.5)] lg:hidden">
          <ul className="wrap py-4">
            {nav.map((k) => (
              <li key={k} className="border-b border-teras/20">
                <Link href={href(lang, k)} onClick={() => setMenu(false)} className="flex min-h-16 items-center text-2xl font-medium">{ui[k][lang]}</Link>
              </li>
            ))}
            <li className="py-5"><Link href={href(lang, "quote")} onClick={() => setMenu(false)} className="btn w-full">{ui.quote[lang]}</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
