import { form } from "@/content/form";
import { office } from "@/content/office";
import type { Service } from "@/content/services";
import type { Lang } from "@/lib/i18n";
import { company } from "@/lib/site";
import { PageTop } from "./PageTop";
import { QuoteForm } from "./QuoteForm";

export const Quote = ({ lang, services }: { lang: Lang; services: Service[] }) => (
  <>
    <PageTop title={form.title[lang]} text={form.intro[lang]} />
    <section className="wrap grid items-start gap-x-20 gap-y-14 py-14 md:py-20 lg:grid-cols-[minmax(0,1.7fr)_1fr]">
      <QuoteForm lang={lang} services={services} />
      <aside className="lg:sticky lg:top-8">
        <h2 className="h3">{form.steps[lang]}</h2>
        <ol className="mt-4">
          {office.steps.slice(1).map((s, i) => (
            <li key={i} className="border-t border-teras/30 py-4"><h3 className="font-medium"><span className="mr-2 text-monja">{i + 1}</span>{s.title[lang]}</h3><p className="mt-1">{s.text[lang]}</p></li>
          ))}
        </ol>
        <p className="mt-6"><a href={`tel:${company.phone.replaceAll(" ", "")}`} className="link">{company.phone}</a><br /><a href={`mailto:${company.email}`} className="link">{company.email}</a></p>
      </aside>
    </section>
  </>
);
