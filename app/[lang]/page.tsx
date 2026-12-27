import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Home } from "@/components/Home";
import { ui } from "@/content/ui";
import { getProjects, getServices } from "@/lib/cms";
import { alternates, isLang } from "@/lib/i18n";
import { company, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { alternates: alternates(lang) } : {};
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [projects, services] = [await getProjects(), await getServices()];
  const jsonLd = {
    "@context": "https://schema.org", "@type": "ProfessionalService", name: company.name, url: `${SITE_URL}/${lang}`,
    email: company.email, telephone: company.phone, description: ui.heroText[lang],
    makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title[lang], description: s.short[lang] } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Home lang={lang} projects={projects} services={services} />
      <Cta lang={lang} />
    </>
  );
}
