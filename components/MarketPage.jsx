import Link from "next/link";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PrintButton from "@/components/PrintButton";
import { AUTHOR, absoluteUrl } from "@/lib/site";
import { VERIFIED } from "@/lib/rules";
import { pathFor, hreflang } from "@/lib/i18n";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

// One market page (pillar, extraordinary or letter) in the market's language. Content is plain
// strings from lib/i18n/<lang>.js; links are added here so content files stay data-only.
const EN = { pillar: "/eu261/", extraordinary: "/flight-delay-compensation/extraordinary-circumstances/", letter: "/claim-letter/" };
export const UPDATED = "2026-12-26";

function Table({ t, label }) {
  return (
    <div className="mt-4 overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <thead><tr>{t.head.map((h) => <th key={h} scope="col" className="border-b border-slate-300 py-2 pr-3 font-semibold text-slate-700">{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-slate-200 py-2 pr-3 align-top text-slate-700">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function marketMetadata(m, kind) {
  const p = m[kind];
  return { title: p.title, description: p.metaDescription, alternates: { canonical: pathFor(m, kind), languages: hreflang(kind) } };
}

export default function MarketPage({ m, kind }) {
  const p = m[kind], u = m.ui;
  const path = pathFor(m, kind);
  const url = absoluteUrl(path);
  const trail = kind === "pillar" ? [{ name: "Home", path: "/" }, { name: p.h1, path }] : [{ name: "Home", path: "/" }, { name: m.pillar.h1, path: pathFor(m, "pillar") }, { name: p.h1, path }];
  return (
    <div lang={m.hreflang} className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-slate-500">
        <Link href={pathFor(m, "pillar")} className="underline">{m.pillar.h1}</Link> · <Link href={EN[kind]} className="underline" hrefLang="en">{u.englishVersion}</Link>
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{p.h1}</h1>
      <p className="mt-3 text-sm text-slate-500">
        {u.writtenBy} <Link href={AUTHOR.url} className="underline">{AUTHOR.name}</Link>. {u.lastUpdated} <time dateTime={UPDATED}>{UPDATED}</time>. {u.amountsChecked} {VERIFIED}.
      </p>
      <p className="mt-4 text-lg text-slate-700">{p.lead}</p>

      {p.sections.length > 2 && (
        <nav aria-label={u.onThisPage} className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-sm">
          <p className="font-semibold text-slate-900">{u.onThisPage}</p>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">{p.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-sky-700 underline">{s.h2}</a></li>)}</ul>
        </nav>
      )}

      {kind === "letter" && (
        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
          <pre className="whitespace-pre-wrap font-[inherit] text-sm text-slate-800">{p.template}</pre>
          <div className="mt-4"><PrintButton label={u.copyLetter} /></div>
        </section>
      )}

      {p.sections.map((s) => (
        <section key={s.id}>
          <h2 id={s.id} className="mt-10 scroll-mt-20 text-2xl font-semibold text-slate-900">{s.h2}</h2>
          {(s.paras || []).map((t, i) => <p key={i} className="mt-3 text-pretty text-slate-700">{t}</p>)}
          {s.list && <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">{s.list.map((t, i) => <li key={i}>{t}</li>)}</ul>}
          {s.table && <Table t={s.table} label={s.h2} />}
        </section>
      ))}

      <section className="mt-10 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <h2 className="text-xl font-semibold text-slate-900">{u.checkTitle}</h2>
        <p className="mt-1 text-sm text-slate-700">{u.checkText}</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <Link href="/#calculator" hrefLang="en" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">{u.checkButton}</Link>
          {kind !== "letter" && <Link href={pathFor(m, "letter")} className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-sky-600">{u.letterLink}</Link>}
          {kind !== "extraordinary" && <Link href={pathFor(m, "extraordinary")} className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-sky-600">{u.extraordinaryLink}</Link>}
        </div>
      </section>

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">{u.faqTitle}</h2>
      <Faq faqs={p.faqs} />

      <h2 className="mt-10 text-lg font-semibold text-slate-900">{u.sources}</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6 text-sm text-slate-600">
        {m.sources.map((s) => <li key={s.url}><a href={s.url} className="underline" rel="nofollow noopener">{s.label}</a></li>)}
      </ul>
      <p className="mt-6 text-sm text-slate-500">{u.generalInfo}</p>

      <JsonLd data={{ ...articleJsonLd({ url, headline: p.h1, description: p.metaDescription, modified: UPDATED }), inLanguage: m.hreflang }} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(p.faqs)} />
    </div>
  );
}
