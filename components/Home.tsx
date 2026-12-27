import Image from "next/image";
import Link from "next/link";
import { office } from "@/content/office";
import { heroPins } from "@/content/points";
import type { Project } from "@/content/projects";
import type { Service } from "@/content/services";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { DEMO } from "@/lib/site";
import { Compare } from "./Compare";

const span = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];
const tint = ["bg-betoni", "bg-puu", "bg-utu", "bg-betoni"];

export function Home({ lang, projects, services }: { lang: Lang; projects: Project[]; services: Service[] }) {
  return (
    <>
      <section className="overflow-hidden bg-utu pb-6 md:pb-10">
        <div className="wrap grid items-end gap-x-14 gap-y-5 pt-6 pb-6 md:pt-8 md:pb-2 lg:grid-cols-[1.75fr_1fr]">
          <h1 className="h1">{ui.heroTitle[lang]}</h1>
          <p className="lead max-w-[38ch] lg:pb-2">{ui.heroText[lang]}</p>
        </div>
        <div className="mx-auto max-w-[116rem] md:px-4">
          <Compare lang={lang} alt={ui.heroAlt[lang]} sizes="(min-width: 1856px) 1824px, 100vw" rest={33}
            desktop={{ src: "/mallit/hero", width: 2400, height: 1080 }} mobile={{ src: "/mallit/mobile", width: 1400, height: 1300 }}>
            {(["mobile", "desktop"] as const).map((view) => (
              <ul key={view} aria-label={ui.projects[lang]} className={view === "mobile" ? "md:hidden" : "max-md:hidden"}>
                {projects.map((p) => (
                  <li key={p.id}>
                    <Link href={href(lang, "projects", `/${p.slug[lang]}`)} className="pin" draggable={false}
                      style={{ left: `${heroPins[view][p.no - 1][0]}%`, top: `${heroPins[view][p.no - 1][1]}%` }}>
                      <b>{p.no}</b><span>{p.name[lang]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </Compare>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <div className="grid items-end gap-x-14 gap-y-4 lg:grid-cols-[1.2fr_1fr]">
          <h2 className="h2">{ui.servicesTitle[lang]}</h2>
          <p className="lead max-w-[46ch]">{ui.servicesIntro[lang]}</p>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-12">
          {services.map((s, i) => (
            <li key={s.id} className={`group relative ${span[i]}`}>
              <div className={`relative h-72 md:h-[26rem] ${tint[i]}`}>
                <Image src={s.image} alt={s.imageAlt[lang]} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-contain p-5 md:p-8" />
              </div>
              <h3 className="h3 mt-5">
                <Link href={href(lang, "services", `#${s.id}`)} className="decoration-monja decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{s.title[lang]}</Link>
              </h3>
              <p className="mt-1.5 max-w-[48ch]">{s.short[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid lg:grid-cols-2">
        {([
          ["home", ui.forHome, ui.forHomeText, ui.forHomeList, ui.forHomeCta, "bg-puu"],
          ["business", ui.forBusiness, ui.forBusinessText, ui.forBusinessList, ui.forBusinessCta, "bg-teras text-white on-dark"],
        ] as const).map(([id, title, text, list, cta, tone]) => (
          <div key={id} className={tone}>
            <div className={`px-[var(--gutter)] py-16 md:py-24 lg:max-w-[46rem] ${id === "home" ? "lg:ml-auto lg:pr-16" : "lg:pl-16"}`}>
              <h2 className="h2">{title[lang]}</h2>
              <p className="lead mt-5 max-w-[46ch]">{text[lang]}</p>
              <ul className="mt-8 border-t border-current/30">
                {list[lang].split("|").map((q) => <li key={q} className="border-b border-current/30 py-3.5 text-xl">{q}</li>)}
              </ul>
              <Link href={href(lang, "quote", id === "home" ? "?service=home&type=home" : "?service=building&type=business")} className="btn mt-9">{cta[lang]}</Link>
            </div>
          </div>
        ))}
      </section>

      <section className="wrap py-20 md:py-28">
        <h2 className="h2">{office.stepsTitle[lang]}</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 xl:grid-cols-4">
          {office.steps.map((s, i) => (
            <li key={i} className="border-t-2 border-teras pt-4">
              <h3 className="h3"><span className="mr-3 text-monja">{i + 1}</span>{s.title[lang]}</h3>
              <p className="mt-2">{s.text[lang]}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10"><Link href={href(lang, "office")} className="link text-xl">{office.peopleTitle[lang]}</Link></p>
      </section>

      <section className="bg-betoni">
        <div className="wrap py-20 md:py-28">
          <h2 className="h2">{ui.reviewsTitle[lang]}</h2>
          {DEMO && <p className="lead mt-4 max-w-[56ch]">{ui.reviewsIntro[lang]}</p>}
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <li key={p.id} className="flex flex-col bg-white">
                <Image src={`/mallit/${p.image}-d.webp`} alt="" width={1680} height={1120} sizes="(min-width: 1024px) 30vw, 100vw" className="bg-utu px-6 pt-6" />
                <div className="flex grow flex-col p-6">
                  <p className="h3">{ui.reviewSlot[lang]} {p.name[lang]}</p>
                  <p className="mt-auto pt-6 text-base">{ui.reviewName[lang]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
