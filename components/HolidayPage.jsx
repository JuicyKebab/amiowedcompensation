import Link from "next/link";
import Faq from "@/components/Faq";
import Byline from "@/components/Byline";
import JsonLd from "@/components/JsonLd";
import { AIRLINES, pageSlug } from "@/data/airlines";
import { buildHolidayPage, HOLIDAY_PAGES, PTR_SOURCE } from "@/lib/holiday";
import { VERIFIED } from "@/lib/rules";
import { absoluteUrl } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

export function holidayMetadata(slug) {
  const c = buildHolidayPage(slug);
  return { title: c.title, description: c.description, alternates: { canonical: `/${HOLIDAY_PAGES[slug]}/` } };
}

export default function HolidayPage({ slug }) {
  const c = buildHolidayPage(slug);
  const path = `/${HOLIDAY_PAGES[slug]}/`;
  const airline = AIRLINES.find((a) => a.slug === slug);
  const delayPath = `/${pageSlug(airline, "delay")}/`;
  const trail = [{ name: "Home", path: "/" }, { name: c.h1, path }];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">Home</Link> <span>/</span> <span className="text-slate-700">{c.h1}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{c.h1}</h1>
      <Byline className="mt-3" />
      <p className="mt-4 text-lg text-slate-700">{c.lead}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/#check" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Check your flight</Link>
        <Link href={delayPath} className="rounded-md border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:border-sky-600">{c.airline} flight delay compensation</Link>
      </div>

      {c.sections.map((s) => (
        <section key={s.h}>
          <h2 className="mt-10 text-2xl font-semibold text-slate-900">{s.h}</h2>
          <p className="mt-3 text-pretty text-slate-700">{s.p}</p>
        </section>
      ))}

      <p className="mt-4 text-sm text-slate-500">
        Sources: <a className="underline" href={PTR_SOURCE} rel="nofollow">Package Travel and Linked Travel Arrangements Regulations 2018</a>,{" "}
        <Link href="/uk261" className="underline">UK261</Link>. Checked {VERIFIED}.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Common questions about {c.brand} holiday compensation</h2>
      <Faq faqs={c.faqs} />

      <section className="mt-10 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <h2 className="text-xl font-semibold text-slate-900">Start with the flight</h2>
        <p className="mt-1 text-sm text-slate-600">The flight claim has a fixed amount, so it is the quickest win. Check yours in seconds.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <Link href="/#check" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Check by flight number</Link>
          <Link href="/claim-letter" className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-sky-600">Free claim letter</Link>
        </div>
      </section>

      <p className="mt-6 text-sm text-slate-500">General information, not legal advice.</p>

      <JsonLd data={articleJsonLd({ url: absoluteUrl(path), headline: c.h1, description: c.description, modified: VERIFIED })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(c.faqs)} />
    </div>
  );
}
