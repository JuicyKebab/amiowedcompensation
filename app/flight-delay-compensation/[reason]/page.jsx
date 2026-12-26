import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import Byline from "@/components/Byline";
import KeepWidget from "@/components/KeepWidget";
import JsonLd from "@/components/JsonLd";
import { REASONS, findReason, allReasonSlugs } from "@/lib/reasons";
import { hreflang } from "@/lib/i18n";
import { RULES, VERIFIED } from "@/lib/rules";
import { SITE, absoluteUrl } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return allReasonSlugs().map((reason) => ({ reason }));
}

export async function generateMetadata({ params }) {
  const { reason } = await params;
  const r = findReason(reason);
  if (!r) return {};
  return {
    title: r.title,
    description: r.metaDescription,
    alternates: { canonical: `/flight-delay-compensation/${reason}/`, ...(reason === "extraordinary-circumstances" ? { languages: hreflang("extraordinary") } : {}) },
  };
}

// Verdict badge — a plain-English, accurate classification of the cause.
const VERDICTS = {
  "usually-yes": { label: "Usually owed", cls: "border-emerald-200 bg-emerald-50 text-emerald-900" },
  "usually-not": { label: "Usually not owed", cls: "border-amber-200 bg-amber-50 text-amber-900" },
  depends: { label: "Depends on your booking", cls: "border-sky-200 bg-sky-50 text-sky-900" },
  "different-law": { label: "A different claim", cls: "border-slate-300 bg-slate-100 text-slate-700" },
};

export default async function ReasonPage({ params }) {
  const { reason } = await params;
  const r = findReason(reason);
  if (!r) notFound();
  const uk = RULES.UK261, eu = RULES.EU261;
  const url = absoluteUrl(`/flight-delay-compensation/${reason}/`);
  const v = VERDICTS[r.verdict];
  const trail = [
    { name: "Home", path: "/" },
    { name: "Flight delay compensation", path: "/flight-delay-compensation/" },
    { name: r.nav, path: `/flight-delay-compensation/${reason}/` },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">Home</Link> <span>/</span>{" "}
        <Link href="/flight-delay-compensation" className="hover:text-sky-700">Flight delay compensation</Link>{" "}
        <span>/</span> <span className="text-slate-700">{r.nav}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{r.h1}</h1>
      <Byline className="mt-3" updated={r.updated} />

      <div className={`mt-4 inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${v.cls}`}>
        {v.label}
      </div>

      <p className="mt-4 text-lg text-slate-700">{r.lead}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/#check" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Check your flight</Link>
        <Link href="/#calculator" className="rounded-md border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:border-sky-600">Work it out by route</Link>
      </div>

      {r.sections.map((s, i) => (
        <section key={i}>
          <h2 className="mt-10 text-2xl font-semibold text-slate-900">{s.h2}</h2>
          {s.paras.map((p, j) => (
            <p key={j} className="mt-3 text-pretty text-slate-700">{p}</p>
          ))}
        </section>
      ))}

      {r.showAmounts && (
        <>
          <h2 className="mt-10 text-2xl font-semibold text-slate-900">How much you could claim</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-left text-slate-600">
                  <th className="p-2.5">Flight distance</th><th className="p-2.5">UK261</th><th className="p-2.5">EU261</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-2.5">Up to 1,500 km</td><td className="p-2.5 tabular-nums">{uk.symbol}{uk.bands.short}</td><td className="p-2.5 tabular-nums">{eu.symbol}{eu.bands.short}</td></tr>
                <tr><td className="p-2.5">1,500–3,500 km</td><td className="p-2.5 tabular-nums">{uk.symbol}{uk.bands.medium}</td><td className="p-2.5 tabular-nums">{eu.symbol}{eu.bands.medium}</td></tr>
                <tr><td className="p-2.5">Over 3,500 km</td><td className="p-2.5 tabular-nums">{uk.symbol}{uk.bands.long}</td><td className="p-2.5 tabular-nums">{eu.symbol}{eu.bands.long}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Fixed amounts by distance: the same calculation the checker uses. For 3–4 hour delays on the longest band the amount can be halved. Amounts verified {VERIFIED} · sources:{" "}
            <a className="underline" href={uk.source} rel="nofollow">CAA</a>, <a className="underline" href={eu.source} rel="nofollow">EU Reg 261/2004</a>.
          </p>
          <KeepWidget
            symbol={eu.symbol}
            amount={eu.bands.long}
            label="example on the highest band (a long-haul flight over 3,500 km under EU261)"
          />
        </>
      )}

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">The law behind this</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-600">
        {r.citations.map((c, i) => (
          <li key={i} className="rounded-lg border border-slate-200 bg-white p-3">
            <span className="font-medium text-slate-900">{c.ref}</span>: {c.note}
          </li>
        ))}
      </ul>
      {r.retainedNote && (
        <p className="mt-3 text-sm text-slate-500">
          The judgments above predate 2021 and were retained in UK law, so UK261 is interpreted the same way as EU261 on these points.
        </p>
      )}

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Common questions</h2>
      <Faq faqs={r.faqs} />

      <p className="mt-8 text-sm text-slate-500">
        {SITE.name} gives general information on air passenger rights, not legal advice, and is independent, not a claim
        agency. Compensation is never guaranteed, so check the reason the airline gave you before claiming. You can claim
        free yourself with our <Link href="/claim-letter" className="underline">claim letter template</Link>, or use a
        claim agency for a success fee: your choice.
      </p>

      <section className="mt-10 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <h2 className="text-xl font-semibold text-slate-900">See what your flight is owed</h2>
        <p className="mt-1 text-sm text-slate-600">The checker applies these rules to your exact route and delay.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <Link href="/#check" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Check by flight number</Link>
          <Link href="/#calculator" className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-sky-600">Work it out by route</Link>
        </div>
      </section>

      <section className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="text-xl font-semibold text-slate-900">Other causes</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {REASONS.filter((o) => o.slug !== r.slug).map((o) => (
            <li key={o.slug}>
              <Link href={`/flight-delay-compensation/${o.slug}/`} className="inline-block rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:border-sky-600">
                {o.nav}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-slate-700">
          See the rules in full: <Link href="/eu261" className="text-sky-700 underline">EU261</Link>,{" "}
          <Link href="/uk261" className="text-sky-700 underline">UK261</Link> and{" "}
          <Link href="/uk261-vs-eu261" className="text-sky-700 underline">UK261 vs EU261</Link>, or browse{" "}
          <Link href="/flight-delay-compensation" className="text-sky-700 underline">compensation by airline</Link>.
        </p>
      </section>

      <JsonLd data={articleJsonLd({ url, headline: r.h1, description: r.metaDescription, modified: r.updated || VERIFIED })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(r.faqs)} />
    </div>
  );
}
