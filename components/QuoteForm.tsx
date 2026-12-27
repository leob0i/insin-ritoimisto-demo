"use client";
import { useEffect, useRef, useState } from "react";
import { form } from "@/content/form";
import type { Service, ServiceId } from "@/content/services";
import { trackLead } from "@/lib/analytics";
import type { Lang } from "@/lib/i18n";
import { company, DEMO } from "@/lib/site";

type Errors = { name?: string; email?: string; message?: string };

export function QuoteForm({ lang, services }: { lang: Lang; services: Service[] }) {
  const [service, setService] = useState<ServiceId>("repair");
  const [type, setType] = useState("home");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<[string, string][] | null>(null);
  const result = useRef<HTMLDivElement>(null);
  const current = services.find((s) => s.id === service)!;

  // Linkki palvelusta tai kohteesta valitsee lomakkeen valmiiksi: ?service=hall&type=business
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const s = services.find((x) => x.id === q.get("service"));
    if (s) setService(s.id);
    const t = form.types.find((x) => x.id === q.get("type"));
    if (t) setType(t.id);
  }, [services]);
  useEffect(() => { if (sent) result.current?.focus(); }, [sent]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const d = new FormData(el);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const err: Errors = {};
    if (!get("name")) err.name = form.errName[lang];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) err.email = form.errEmail[lang];
    if (get("message").length < 5) err.message = form.errMessage[lang];
    setErrors(err);
    const first = (["message", "name", "email"] as const).find((k) => err[k]);
    if (first) return (el.elements.namedItem(first) as HTMLElement).focus();

    const files = d.getAll("files").filter((f): f is File => f instanceof File && f.size > 0).map((f) => f.name).join(", ");
    const rows: [string, string][] = [
      [form.service[lang], current.title[lang]],
      ...current.fields.map((f): [string, string] => [f.label[lang], get(f.id)]),
      [form.message[lang], get("message")], [form.files[lang], files],
      [form.type[lang], form.types.find((t) => t.id === type)!.label[lang]],
      [form.name[lang], get("name")], [form.email[lang], get("email")], [form.phone[lang].replace(/ \(.*/, ""), get("phone")],
    ];
    // DEMO: mitään ei lähetetä. Tuotannossa tästä kutsutaan lähetysrajapintaa (esim. /api/tarjous),
    // ja trackLead kutsutaan vasta, kun lähetys on onnistunut.
    if (!DEMO) trackLead(service);
    setSent(rows.filter(([, v]) => v));
  }

  if (sent) return (
    <div ref={result} tabIndex={-1} className="bg-betoni p-6 outline-none md:p-10">
      <h2 className="h2">{form.doneTitle[lang]}</h2>
      <p className="lead mt-4">{form.doneText[lang]} {company.email}</p>
      <dl className="mt-8">
        {sent.map(([k, v]) => (
          <div key={k} className="grid gap-x-8 border-t border-teras/25 py-3 sm:grid-cols-[14rem_1fr]"><dt>{k}</dt><dd className="font-medium break-words">{v}</dd></div>
        ))}
      </dl>
      <button type="button" onClick={() => setSent(null)} className="btn mt-8">{form.again[lang]}</button>
    </div>
  );

  const text = (id: "name" | "email" | "phone", kind: string, auto: string) => {
    const error = id === "phone" ? undefined : errors[id];
    return (
      <div>
        <label className="field"><span>{form[id][lang]}</span>
          <input name={id} type={kind} autoComplete={auto} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} className="input" />
        </label>
        {error && <p id={`${id}-e`} className="err">{error}</p>}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-14">
      <fieldset>
        <legend className="h3">{form.service[lang]}</legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <label key={s.id} className={`flex min-h-16 cursor-pointer items-center gap-3 border-2 px-4 py-3 leading-snug font-medium has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-monja ${s.id === service ? "border-teras bg-teras text-white" : "border-teras/35 hover:border-teras"}`}>
              <input type="radio" name="service" value={s.id} checked={s.id === service} onChange={() => setService(s.id)} className="size-5 shrink-0 accent-monja" />{s.title[lang]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-6">
        <legend className="h3 mb-4">{form.about[lang]}</legend>
        <div key={service} className="grid gap-6 sm:grid-cols-2">
          {current.fields.map((f) => (
            <label key={f.id} className="field flex flex-col justify-end"><span>{f.label[lang]}</span>
              {f.options ? (
                <select name={f.id} defaultValue="" className="input"><option value="">{form.choose[lang]}</option>{f.options.map((o) => <option key={o.fi}>{o[lang]}</option>)}</select>
              ) : <input name={f.id} placeholder={f.hint?.[lang]} className="input placeholder:text-teras/70" />}
            </label>
          ))}
        </div>
        <div>
          <label className="field"><span>{form.message[lang]}</span><small>{form.messageHint[lang]}</small>
            <textarea name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-e" : undefined} className="input" />
          </label>
          {errors.message && <p id="message-e" className="err">{errors.message}</p>}
        </div>
        <label className="field"><span>{form.files[lang]}</span><small>{form.filesHint[lang]}</small>
          <input name="files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="input file:mr-4 file:bg-teras file:px-3 file:py-1 file:text-white" />
        </label>
      </fieldset>

      <fieldset className="grid gap-6">
        <legend className="h3 mb-4">{form.you[lang]}</legend>
        <label className="field sm:max-w-[calc(50%-0.75rem)]"><span>{form.type[lang]}</span>
          <select name="type" value={type} onChange={(e) => setType(e.target.value)} className="input">{form.types.map((t) => <option key={t.id} value={t.id}>{t.label[lang]}</option>)}</select>
        </label>
        <div className="grid items-start gap-6 sm:grid-cols-2">{text("name", "text", "name")}{text("email", "email", "email")}{text("phone", "tel", "tel")}</div>
      </fieldset>
      <button type="submit" className="btn min-h-16 justify-self-start px-9 text-xl">{form.send[lang]}</button>
    </form>
  );
}
