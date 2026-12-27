import Image from "next/image";
import { office } from "@/content/office";
import type { Lang } from "@/lib/i18n";
import { company, DEMO } from "@/lib/site";
import { PageTop } from "./PageTop";

export function Office({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={office.title[lang]} text={office.intro[lang]} />
      <section className="wrap grid gap-x-16 gap-y-10 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative min-h-80 bg-betoni lg:order-2">
          <Image src="/mallit/hall-f.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain p-6" />
        </div>
        <div>
          <h2 className="h2">{office.stepsTitle[lang]}</h2>
          <ol className="mt-8">
            {office.steps.map((s, i) => (
              <li key={i} className="flex gap-5 border-t border-teras/30 py-5">
                <span className="text-3xl leading-none font-medium text-monja">{i + 1}</span>
                <div><h3 className="h3">{s.title[lang]}</h3><p className="mt-1.5 max-w-[50ch]">{s.text[lang]}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-betoni">
        <div className="wrap py-16 md:py-24">
          <h2 className="h2">{office.peopleTitle[lang]}</h2>
          {DEMO && <p className="mt-4 max-w-[60ch]">{office.peopleNote[lang]}</p>}
          <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {office.people.map((p) => (
              <li key={p.role.fi} className="border-t-2 border-teras pt-4"><h3 className="h3">{p.role[lang]}</h3><p className="mt-2">{p.text[lang]}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap grid gap-x-16 gap-y-6 py-16 md:grid-cols-2 md:py-20">
        <div><h2 className="h2">{office.contact[lang]}</h2><p className="mt-4 max-w-[44ch]">{office.contactText[lang]}</p></div>
        <address className="text-2xl leading-relaxed not-italic md:text-3xl">
          <a href={`tel:${company.phone.replaceAll(" ", "")}`} className="link">{company.phone}</a><br />
          <a href={`mailto:${company.email}`} className="link break-words">{company.email}</a>
        </address>
      </section>
    </>
  );
}
