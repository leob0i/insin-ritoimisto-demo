import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import type { Service } from "@/content/services";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { PageTop } from "./PageTop";

const tint = ["bg-betoni", "bg-puu", "bg-utu", "bg-betoni"];

export function Services({ lang, services, projects }: { lang: Lang; services: Service[]; projects: Project[] }) {
  return (
    <>
      <PageTop title={ui.servicesTitle[lang]} text={ui.servicesIntro[lang]} />
      {services.map((s, i) => {
        const p = projects.find((q) => q.id === s.project)!;
        return (
          <section key={s.id} id={s.id} className="wrap grid items-center gap-x-16 gap-y-8 py-14 md:py-20 lg:grid-cols-2">
            <div className={`relative aspect-[4/3] ${tint[i]} ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={s.image} alt={s.imageAlt[lang]} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain p-5 md:p-9" />
            </div>
            <div>
              <h2 className="h2">{s.title[lang]}</h2>
              <p className="lead mt-5 max-w-[52ch]">{s.text[lang]}</p>
              <h3 className="mt-8 text-xl font-medium">{ui.youGet[lang]}</h3>
              <ul className="mt-2 border-t border-teras/25">
                {s.gets[lang].map((g) => <li key={g} className="border-b border-teras/25 py-2.5">{g}</li>)}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href={href(lang, "quote", `?service=${s.id}`)} className="btn">{ui.quote[lang]}</Link>
                <Link href={href(lang, "projects", `/${p.slug[lang]}`)} className="link">{ui.relatedProject[lang]}: {p.name[lang]}</Link>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
