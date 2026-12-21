import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import Byline from "@/components/Byline";
import KeepWidget from "@/components/KeepWidget";
import JsonLd from "@/components/JsonLd";
import delayStats from "@/data/delay-stats-2025.json";
import { allAirlinePages, findAirlinePage, siblingAirlines, pageSlug } from "@/data/airlines";
import { getAirlineAdr } from "@/lib/adr";
import { buildAirlinePage } from "@/lib/content";
import { airportsForAirline, YEAR as AIRPORT_YEAR } from "@/lib/airportDelays";
import { HOLIDAY_BRANDS, HOLIDAY_PAGES } from "@/lib/holiday";
import { RULES, VERIFIED } from "@/lib/rules";
import { SITE, absoluteUrl } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return allAirlinePages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = findAirlinePage(slug);
  if (!page) return {};
  const c = buildAirlinePage(page.airline, page.scenario);
  return { title: c.title, description: c.description, alternates: { canonical: `/${slug}/` } };
}

export default async function AirlinePage({ params }) {
  const { slug } = await params;
  const page = findAirlinePage(slug);
  if (!page) notFound();
  const { airline, scenario } = page;
  const c = buildAirlinePage(airline, scenario);
  const uk = RULES.UK261, eu = RULES.EU261;
  const url = absoluteUrl(`/${slug}/`);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Flight delay compensation", path: "/flight-delay-compensation/" },
    { name: c.h1, path: `/${slug}/` },
  ];
  const counterpart = scenario === "delay" ? "cancellation" : "delay";
  const counterpartSlug = pageSlug(airline, counterpart);
  // jet2-flight-cancellation-compensation redirect (worker.js, GSC-cannibalisatie
  // 27 okt) -- de "Also see counterpart" link zou anders naar zichzelf terugwijzen.
  const counterpartRetired = counterpartSlug === "jet2-flight-cancellation-compensation";
  const siblings = siblingAirlines(airline.slug, 5);
  const adr = getAirlineAdr(airline.slug);
  // Worked keep-100% example on the highest (long-haul) band of the regime that
  // primarily applies to this carrier. Real band amount, not an invented figure.
  const exRule = airline.region === "EU" ? eu : uk;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">Home</Link> <span>/</span> <Link href="/flight-delay-compensation" className="hover:text-sky-700">Flight delay compensation</Link> <span>/</span> <span className="text-slate-700">{c.h1}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{c.h1}</h1>
      <Byline className="mt-3" />
      <p className="mt-4 text-lg text-slate-700">{c.lead}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/#check" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Check this flight</Link>
        <Link href="/#calculator" className="rounded-md border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:border-sky-600">Work it out by route</Link>
      </div>

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">How much can you claim?</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-slate-600">
              <th className="p-2.5">Flight distance</th>
              <th className="p-2.5">UK261</th>
              <th className="p-2.5">EU261</th>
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
        Fixed amounts by distance. For 3–4 hour delays on the longest band the amount can be halved. Amounts verified {VERIFIED} · sources:{" "}
        <a className="underline" href={uk.source} rel="nofollow">CAA</a>, <a className="underline" href={eu.source} rel="nofollow">EU Reg 261/2004</a>.
      </p>

      <KeepWidget
        symbol={exRule.symbol}
        amount={exRule.bands.long}
        label={`example on the highest band (a long-haul flight over 3,500 km under ${exRule.label})`}
      />

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Does UK261 or EU261 apply to {airline.name}?</h2>
      <p className="mt-3 text-pretty text-slate-700">{c.regimeNote}</p>
      {(() => {
        const st = delayStats.airlines.find((x) => x.name.toLowerCase() === airline.name.toLowerCase());
        if (!st) return null;
        return (
          <p className="mt-3 text-pretty text-slate-700">
            In {delayStats.year}, {st.pctLate3h.toFixed(2)}% of {airline.name}&rsquo;s {st.flights.toLocaleString("en-GB")} scheduled
            arrivals at UK airports landed 3 hours or more late and {st.pctCancelled.toFixed(2)}% were cancelled, according to UK CAA
            data. <Link href="/uk-flight-delay-statistics-2025/" className="text-sky-700 underline">Compare all airlines</Link>.
          </p>
        );
      })()}

      {(() => {
        const ports = airportsForAirline(airline).slice(0, 6);
        return (
          <>
            <h2 className="mt-10 text-2xl font-semibold text-slate-900">{airline.name} delays at UK airports</h2>
            {ports.length > 0 ? (
              <>
                <p className="mt-3 text-slate-700">
                  Scheduled {airline.name} arrivals in {AIRPORT_YEAR} at the UK airports where it is one of the larger carriers, from UK CAA data.
                </p>
                <ul className="mt-3 space-y-1.5 text-slate-700">
                  {ports.map(({ airport, row }) => (
                    <li key={airport.slug}>
                      <Link href={`/uk-airport-delays/${airport.slug}/`} className="font-medium text-sky-700 underline">{airport.display} Airport delays</Link>
                      : {row.flights.toLocaleString("en-GB")} arrivals, {row.pctLate3h.toFixed(2)}% landed 3+ hours late, {row.pctCancelled.toFixed(2)}% cancelled.
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-3 text-slate-700">
                {airline.name} is not among the larger carriers at any single UK airport in the {AIRPORT_YEAR} CAA data.
              </p>
            )}
            <p className="mt-3 text-slate-700">
              See <Link href="/uk-airport-delays/" className="text-sky-700 underline">delays at every major UK airport</Link>.
            </p>
          </>
        );
      })()}
      {HOLIDAY_PAGES[airline.slug] && (
        <p className="mt-4 rounded-lg border border-slate-200 bg-white p-4 text-slate-700">
          Was this flight part of a package holiday? Then the hotel and transfers are covered too:{" "}
          <Link href={`/${HOLIDAY_PAGES[airline.slug]}/`} className="font-medium text-sky-700 underline">{HOLIDAY_BRANDS[airline.slug].brand} holiday compensation</Link>.
        </p>
      )}

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Common questions about {airline.name} compensation</h2>
      <Faq faqs={c.faqs} />

      <p className="mt-6 text-slate-700">
        Whether you&rsquo;re owed often comes down to the cause: a{" "}
        <Link href="/flight-delay-compensation/technical-fault" className="text-sky-700 underline">technical fault</Link> or an{" "}
        <Link href="/flight-delay-compensation/airline-strike" className="text-sky-700 underline">airline staff strike</Link>{" "}
        usually still pays, while{" "}
        <Link href="/flight-delay-compensation/weather" className="text-sky-700 underline">weather</Link> or an{" "}
        <Link href="/flight-delay-compensation/atc-strike" className="text-sky-700 underline">ATC strike</Link>{" "}
        usually doesn&rsquo;t. See all{" "}
        <Link href="/flight-delay-compensation#reasons" className="text-sky-700 underline">causes and how each is treated</Link>.
      </p>

      <section className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="text-xl font-semibold text-slate-900">{airline.name} rejected your claim?</h2>
        <p className="mt-2 text-sm text-slate-700">
          You can escalate for free.{" "}
          {adr.scheme.approved
            ? <>{airline.name} is in the <strong>{adr.scheme.name}</strong> ADR scheme, free to you, funded by the airline, and binding on it if you accept the decision{adr.changing ? " (though this is changing: see the guide)" : ""}.</>
            : adr.scheme.key === "unverified"
              ? <>We could not confirm an approved ADR scheme for {airline.name}: it is not on the AviationADR or CEDR member lists. Ask {airline.name} which body handles its complaints; if there is none, the <strong>CAA&rsquo;s PACT team</strong> can review it (it can&rsquo;t make a binding decision) and small claims is the backstop.</>
              : <>{airline.name} is not in an approved ADR scheme, so the <strong>CAA&rsquo;s PACT team</strong> reviews complaints (it can&rsquo;t make a binding decision) and small claims is the backstop.</>}
        </p>
        <Link href="/flight-compensation-airline-rejected" className="mt-3 inline-block rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800">
          What to do if the airline rejects your claim
        </Link>
      </section>

      <p className="mt-6 text-sm text-slate-500">
        {SITE.name} gives general information, not legal advice. Check {airline.name}&rsquo;s stated reason before claiming.
      </p>

      <section className="mt-10 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <h2 className="text-xl font-semibold text-slate-900">Check your {airline.name} flight</h2>
        <p className="mt-1 text-sm text-slate-600">See the exact amount for your flight in seconds.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <Link href="/#check" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Check by flight number</Link>
          <Link href="/#calculator" className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-sky-600">Work it out by route</Link>
        </div>
      </section>

      <section className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="text-xl font-semibold text-slate-900">Related</h2>
        <p className="mt-3 text-slate-700">
          {!counterpartRetired && (
            <>
              Also see{" "}
              <Link href={`/${counterpartSlug}/`} className="font-medium text-sky-700 underline">
                {airline.name} flight {counterpart} compensation
              </Link>
              , or the rules:{" "}
            </>
          )}
          {counterpartRetired && "See the rules: "}
          <Link href="/uk261" className="text-sky-700 underline">UK261</Link>,{" "}
          <Link href="/eu261" className="text-sky-700 underline">EU261</Link> and{" "}
          <Link href="/uk261-vs-eu261" className="text-sky-700 underline">UK261 vs EU261</Link>.
        </p>
        <p className="mt-3 text-slate-700">
          Ready to claim? Use our{" "}
          <Link href="/claim-letter" className="font-medium text-sky-700 underline">free claim letter template</Link>
          {" "}to do it yourself, or see{" "}
          <Link href="/flight-delay-compensation" className="font-medium text-sky-700 underline">all airline compensation pages</Link>.
        </p>
        <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-slate-500">Other airlines</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {siblings.map((s) => (
            <li key={s.slug} className="flex gap-2">
              <Link href={`/${pageSlug(s, "delay")}/`} className="inline-block rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:border-sky-600">
                {s.name} delay compensation
              </Link>
              {/* jet2-flight-cancellation-compensation redirect naar de delay-variant
                  (worker.js, GSC-cannibalisatie 27 okt) -- geen eigen link meer. */}
              {s.slug !== "jet2" && (
                <Link href={`/${pageSlug(s, "cancellation")}/`} className="inline-block rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:border-sky-600">
                  {s.name} cancellation compensation
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <JsonLd data={articleJsonLd({ url, headline: c.h1, description: c.description, modified: VERIFIED, airline })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(c.faqs)} />
    </div>
  );
}
