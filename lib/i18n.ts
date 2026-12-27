export const langs = ["fi", "en", "sv"] as const;
export type Lang = (typeof langs)[number];
/** Sama teksti kolmella kielellä. */
export type L = Record<Lang, string>;
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);
export const langName: L = { fi: "Suomi", en: "English", sv: "Svenska" };

export const pages = {
  services: { fi: "palvelut", en: "services", sv: "tjanster" },
  projects: { fi: "referenssit", en: "projects", sv: "referenser" },
  office: { fi: "toimisto", en: "office", sv: "kontoret" },
  quote: { fi: "tarjouspyynto", en: "request-a-quote", sv: "offertforfragan" },
} as const;
export type PageKey = keyof typeof pages;

export const href = (lang: Lang, page?: PageKey, rest = "") => `/${lang}${page ? `/${pages[page][lang]}` : ""}${rest}`;

export const pageFromSlug = (lang: Lang, slug: string) =>
  (Object.keys(pages) as PageKey[]).find((k) => pages[k][lang] === slug);

export const alternates = (lang: Lang, page?: PageKey, slug?: L) => {
  const url = (l: Lang) => href(l, page, slug ? `/${slug[l]}` : "");
  return { canonical: url(lang), languages: { fi: url("fi"), en: url("en"), sv: url("sv"), "x-default": url("fi") } };
};
