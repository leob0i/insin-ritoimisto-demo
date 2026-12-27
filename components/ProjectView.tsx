import Image from "next/image";
import Link from "next/link";
import { partPoints } from "@/content/points";
import type { Project } from "@/content/projects";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { DEMO } from "@/lib/site";
import { Compare } from "./Compare";
import { Cta } from "./Cta";

export function ProjectView({ lang, p, next }: { lang: Lang; p: Project; next: Project }) {
  return (
    <>
      <section className="bg-utu pb-8">
        <div className="wrap pt-6 md:pt-8">
          <p><Link href={href(lang, "projects")} className="link">{ui.projects[lang]}</Link></p>
          <div className="mt-5 grid items-start gap-x-14 gap-y-5 lg:grid-cols-[1.1fr_1fr]">
            <div className="flex items-start gap-4 md:gap-6">
              <span className="grid size-14 shrink-0 place-items-center bg-monja text-3xl font-semibold text-white md:size-20 md:text-5xl">{p.no}</span>
              <div>
                <h1 className="h1">{p.name[lang]}</h1>
                <p className="mt-2 text-xl">{p.kind[lang]}</p>
              </div>
            </div>
            <p className="lead max-w-[50ch] lg:pt-2">{p.lead[lang]}</p>
          </div>
        </div>
        <div className="mx-auto mt-4 w-full max-w-[72rem]">
          <Compare lang={lang} alt={p.alt[lang]} sizes="(min-width: 1152px) 1152px, 100vw" rest={50} desktop={{ src: `/mallit/${p.image}`, width: 1680, height: 1120 }} />
        </div>
      </section>

      <dl className="wrap grid gap-x-10 gap-y-6 py-10 sm:grid-cols-2 xl:grid-cols-4">
        {p.facts.map((f) => (
          <div key={f.label.fi} className="border-t-2 border-teras pt-3">
            <dt className="text-base">{f.label[lang]}</dt>
            <dd className="text-xl leading-snug font-medium text-balance">{f.value[lang]}</dd>
          </div>
        ))}
      </dl>
      {DEMO && <p className="wrap text-base">{ui.exampleProject[lang]}</p>}

      <section className="wrap grid gap-x-16 gap-y-12 py-16 md:grid-cols-2 md:py-24">
        <div><h2 className="h2">{ui.startingPoint[lang]}</h2><p className="lead mt-5 max-w-[52ch]">{p.start[lang]}</p></div>
        <div><h2 className="h2">{ui.solution[lang]}</h2><p className="lead mt-5 max-w-[52ch]">{p.solution[lang]}</p></div>
      </section>

      <section className="bg-betoni">
        <div className="wrap grid items-start gap-x-14 gap-y-10 py-16 md:py-24 xl:grid-cols-[1.6fr_1fr]">
          <div className="xl:sticky xl:top-8">
            <h2 className="h2">{ui.engineering[lang]}</h2>
            <p className="mt-3">{ui.engineeringText[lang]}</p>
            <div className="relative mt-6">
              <Image src={`/mallit/${p.image}-f.webp`} alt="" width={1680} height={1120} sizes="(min-width: 1280px) 60vw, 100vw" />
              {partPoints[p.id].map(([x, y], i) => <span key={i} aria-hidden="true" className="mark" style={{ left: `${x}%`, top: `${y}%` }}>{i + 1}</span>)}
            </div>
          </div>
          <ol className="grid gap-x-10 md:grid-cols-2 xl:grid-cols-1">
            {p.parts.map((d, i) => (
              <li key={i} className="flex gap-4 border-t border-teras/30 py-5">
                <span className="grid size-9 shrink-0 place-items-center bg-teras font-semibold text-white">{i + 1}</span>
                <div><h3 className="h3">{d.title[lang]}</h3><p className="mt-1.5">{d.text[lang]}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <h2 className="h2">{ui.officeWork[lang]}</h2>
        <ol className="mt-10">
          {p.work.map((w, i) => (
            <li key={i} className="grid gap-x-10 gap-y-2 border-t border-teras/30 py-6 lg:grid-cols-[1fr_1.5fr_1.1fr]">
              <h3 className="h3"><span className="mr-3 text-monja">{i + 1}</span>{w.title[lang]}</h3>
              <p className="max-w-[56ch]">{w.text[lang]}</p>
              <p><span className="block text-base">{ui.delivered[lang]}</span><span className="font-medium">{w.output[lang]}</span></p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-puu">
        <div className="wrap grid items-center gap-x-14 gap-y-8 py-14 md:py-16 lg:grid-cols-[1.25fr_1fr]">
          <Image src={`/mallit/d-${p.image}.webp`} alt="" width={1400} height={1050} sizes="(min-width: 1024px) 52vw, 100vw" />
          <div><h2 className="h2">{p.detail.title[lang]}</h2><p className="lead mt-5 max-w-[46ch]">{p.detail.text[lang]}</p></div>
        </div>
      </section>

      <Cta lang={lang} title={ui.similar} query={`?service=${p.service}`} />

      <section className="group relative bg-betoni">
        <div className="wrap grid items-center gap-x-14 gap-y-4 py-10 md:grid-cols-[1fr_1fr]">
          <div>
            <p>{ui.next[lang]}</p>
            <h2 className="h2"><Link href={href(lang, "projects", `/${next.slug[lang]}`)} className="decoration-monja decoration-4 underline-offset-8 group-hover:underline after:absolute after:inset-0">{next.name[lang]}</Link></h2>
          </div>
          <Image src={`/mallit/${next.image}-d.webp`} alt="" width={1680} height={1120} sizes="(min-width: 768px) 45vw, 100vw" className="w-full max-w-lg justify-self-end" />
        </div>
      </section>
    </>
  );
}
