import Link from "next/link";
import { ui } from "@/content/ui";
import { langs } from "@/lib/i18n";

export default function NotFound() {
  return (
    <section className="wrap py-24">
      <h1 className="h1">{ui.notFound.fi}</h1>
      {langs.map((l) => <p key={l} lang={l} className="mt-5">{ui.notFoundText[l]} <Link href={`/${l}`} className="link">{ui.home[l]}</Link></p>)}
    </section>
  );
}
