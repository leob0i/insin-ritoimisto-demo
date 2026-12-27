import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { PageTop } from "./PageTop";

export function Projects({ lang, projects }: { lang: Lang; projects: Project[] }) {
  return (
    <>
      <PageTop title={ui.projectsTitle[lang]} text={ui.projectsText[lang]} />
      <ul className="wrap grid gap-x-8 gap-y-14 py-14 md:grid-cols-2 md:py-20">
        {projects.map((p) => (
          <li key={p.id} className="group relative">
            <div className="relative bg-betoni p-5 md:p-8">
              {/* Osoittimen alla valmis talo vaihtuu rungoksi */}
              <Image src={`/mallit/${p.image}-d.webp`} alt={p.alt[lang]} width={1680} height={1120} sizes="(min-width: 768px) 48vw, 100vw" className="transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0" />
              <Image src={`/mallit/${p.image}-f.webp`} alt="" width={1680} height={1120} sizes="(min-width: 768px) 48vw, 100vw" className="absolute inset-0 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 md:p-8" />
            </div>
            <div className="mt-5 flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center bg-monja text-2xl font-semibold text-white">{p.no}</span>
              <div>
                <h2 className="h3"><Link href={href(lang, "projects", `/${p.slug[lang]}`)} className="decoration-monja decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{p.name[lang]}</Link></h2>
                <p>{p.kind[lang]}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
