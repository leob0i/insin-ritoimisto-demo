import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Office } from "@/components/Office";
import { Projects } from "@/components/Projects";
import { Quote } from "@/components/Quote";
import { Services } from "@/components/Services";
import { form } from "@/content/form";
import { office } from "@/content/office";
import { ui } from "@/content/ui";
import { getProjects, getServices } from "@/lib/cms";
import { alternates, isLang, langs, pageFromSlug, pages, type PageKey } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => (Object.keys(pages) as PageKey[]).map((k) => ({ lang, slug: pages[k][lang] })));

const intro = { services: ui.servicesIntro, projects: ui.projectsText, office: office.intro, quote: form.intro };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = isLang(lang) ? pageFromSlug(lang, slug) : undefined;
  if (!isLang(lang) || !page) return {};
  return { title: ui[page][lang], description: intro[page][lang], alternates: alternates(lang, page) };
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const page = isLang(lang) ? pageFromSlug(lang, slug) : undefined;
  if (!isLang(lang) || !page) notFound();
  const [projects, services] = [await getProjects(), await getServices()];
  if (page === "quote") return <Quote lang={lang} services={services} />;
  return (
    <>
      {page === "services" && <Services lang={lang} services={services} projects={projects} />}
      {page === "projects" && <Projects lang={lang} projects={projects} />}
      {page === "office" && <Office lang={lang} />}
      <Cta lang={lang} />
    </>
  );
}
