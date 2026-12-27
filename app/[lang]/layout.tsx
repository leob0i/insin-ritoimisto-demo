import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Consent } from "@/components/Consent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ui } from "@/content/ui";
import { isLang, langs } from "@/lib/i18n";
import { company, DEMO, LIVE, SITE_URL } from "@/lib/site";
import "../globals.css";

const fira = localFont({
  src: [
    { path: "../fonts/FiraSans-Regular.woff2", weight: "400" },
    { path: "../fonts/FiraSans-Medium.woff2", weight: "500" },
    { path: "../fonts/FiraSans-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-fira", display: "swap",
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#cbdade" };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${ui.metaTitle[lang]} | ${company.name}`, template: `%s | ${company.name}` },
    description: ui.heroText[lang],
    robots: LIVE ? { index: true, follow: true } : { index: false, follow: false },
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
    openGraph: { siteName: company.name, locale: { fi: "fi_FI", en: "en_GB", sv: "sv_FI" }[lang], type: "website", images: [{ url: "/mallit/jako.jpg", width: 1200, height: 630 }] },
  };
}

export default async function Layout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={fira.variable}>
      <body className="flex min-h-dvh flex-col">
        <a href="#sisalto" className="absolute left-4 z-50 -translate-y-full bg-teras px-5 py-3 font-medium text-white focus:translate-y-0">{ui.skip[lang]}</a>
        {DEMO && <p className="bg-teras px-4 py-1.5 text-center text-[0.95rem] leading-snug text-white">{ui.demo[lang]}</p>}
        <Header lang={lang} />
        <main id="sisalto">{children}</main>
        <Footer lang={lang} />
        <Consent lang={lang} />
      </body>
    </html>
  );
}
