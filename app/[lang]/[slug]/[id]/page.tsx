import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/ProjectView";
import { getProject, getProjects } from "@/lib/cms";
import { alternates, isLang, langs, pages } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string; slug: string; id: string }> };

export const dynamicParams = false;
export const generateStaticParams = async () => {
  const projects = await getProjects();
  return langs.flatMap((lang) => projects.map((p) => ({ lang, slug: pages.projects[lang], id: p.slug[lang] })));
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const p = isLang(lang) ? await getProject(lang, id) : undefined;
  if (!isLang(lang) || !p) return {};
  return { title: `${p.name[lang]}: ${p.kind[lang]}`, description: p.lead[lang], alternates: alternates(lang, "projects", p.slug) };
}

export default async function Page({ params }: Props) {
  const { lang, slug, id } = await params;
  if (!isLang(lang) || slug !== pages.projects[lang]) notFound();
  const projects = await getProjects();
  const i = projects.findIndex((p) => p.slug[lang] === id);
  if (i < 0) notFound();
  return <ProjectView lang={lang} p={projects[i]} next={projects[(i + 1) % projects.length]} />;
}
