import Link from "next/link";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";

export const Cta = ({ lang, title = ui.ctaTitle, query = "" }: { lang: Lang; title?: Record<Lang, string>; query?: string }) => (
  <section className="bg-monja text-white on-dark">
    <div className="wrap grid items-center gap-x-14 gap-y-8 py-16 md:grid-cols-[1fr_auto] md:py-20">
      <div>
        <h2 className="h2">{title[lang]}</h2>
        <p className="lead mt-4 max-w-[50ch]">{ui.ctaText[lang]}</p>
      </div>
      <Link href={href(lang, "quote", query)} className="inline-flex min-h-16 items-center justify-center bg-white px-9 text-xl font-medium text-teras hover:bg-puu">{ui.quote[lang]}</Link>
    </div>
  </section>
);
