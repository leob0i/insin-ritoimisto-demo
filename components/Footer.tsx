import Link from "next/link";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { company } from "@/lib/site";
import { Mark } from "./Logo";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="on-dark mt-auto bg-teras text-white">
      <div className="wrap grid gap-x-12 gap-y-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <p className="flex items-center gap-4 self-start text-xl leading-tight font-medium"><Mark className="h-11 shrink-0 text-[#e2674c]" /><span>{company.name}</span></p>
        <ul>
          {(["services", "projects", "office", "quote"] as const).map((k) => (
            <li key={k}><Link href={href(lang, k)} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">{ui[k][lang]}</Link></li>
          ))}
        </ul>
        <address className="not-italic">
          <a href={`tel:${company.phone.replaceAll(" ", "")}`} className="flex min-h-10 items-center underline-offset-4 hover:underline">{company.phone}</a>
          <a href={`mailto:${company.email}`} className="flex min-h-10 items-center underline-offset-4 hover:underline">{company.email}</a>
        </address>
      </div>
    </footer>
  );
}
