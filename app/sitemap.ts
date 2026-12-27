import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/cms";
import { href, langs, pages, type PageKey } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return langs.flatMap((l) => [
    { url: SITE_URL + href(l) },
    ...(Object.keys(pages) as PageKey[]).map((k) => ({ url: SITE_URL + href(l, k) })),
    ...projects.map((p) => ({ url: SITE_URL + href(l, "projects", `/${p.slug[l]}`) })),
  ]);
}
