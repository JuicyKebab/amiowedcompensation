import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import DelayTable from "@/components/DelayTable";
import { RULES } from "@/lib/rules";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";
import { YEAR, PERIOD, COVERAGE, IN_PERIOD, IN_PERIOD_CAP, trend, allAirports, findAirport, combined, oneIn, monthName, airlineDelayPath } from "@/lib/airportDelays";
import { routeRentalLink, airportRentalLink } from "@/lib/sisterSites";

export const dynamicParams = false;

const SOURCE = "https://www.caa.co.uk/data-and-analysis/uk-aviation-market/flight-punctuality/uk-flight-punctuality-statistics/2026/";
const fmt = (n) => n.toLocaleString("en-GB");
const ordinal = (n) => (n % 100 >= 11 && n % 100 <= 13 ? `${n}th` : `${n}${{ 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th"}`);

export function generateStaticParams() {
  return allAirports().map((a) => ({ slug: a.slug }));
}

function summary(a) {
  const c = combined(a.arrivals);
  return `${IN_PERIOD_CAP}, 1 in ${oneIn(c)} scheduled arrivals at ${a.display} landed 3 hours or more late or was cancelled (${c.toFixed(2)}%).`;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = findAirport(slug);
  if (!a) return {};
  return {
    title: `${a.display} Airport delays: ${YEAR} statistics`,
    description: `${summary(a)} Airlines, routes and months with the most disruption, from UK CAA data.`,
    alternates: { canonical: `/uk-airport-delays/${slug}/` },
  };
}

function buildFaqs(a, worstMonth, worstAirline) {
  const uk = RULES.UK261;
  const c = combined(a.arrivals);
  const faqs = [
    {
      q: `How often are flights to ${a.display} delayed?`,
      a: `${IN_PERIOD_CAP}, ${a.arrivals.pctLate3h.toFixed(2)}% of scheduled arrivals at ${a.display} landed 3 hours or more late and ${a.arrivals.pctCancelled.toFixed(2)}% were cancelled, about 1 in ${oneIn(c)} flights combined. The average arrival delay was ${a.arrivals.avgDelayMin} minutes.`,
    },
    {
      q: `Which month had the most delays at ${a.display}?`,
      a: `${monthName(worstMonth.month)} ${YEAR}, when ${combined(worstMonth).toFixed(2)}% of arrivals were 3 hours or more late or cancelled.`,
    },
  ];
  if (worstAirline) {
    faqs.push({
      q: `Which airline had the most delays and cancellations at ${a.display}?`,
      a: `Among airlines with at least 1,000 arrivals there, ${worstAirline.name} had the highest combined rate ${IN_PERIOD}: ${combined(worstAirline).toFixed(2)}% of its flights were 3 hours or more late or cancelled.`,
    });
  }
  faqs.push({
    q: `Can I claim compensation for a delayed flight at ${a.display}?`,
    a: `If your flight arrived 3 hours or more late, or was cancelled less than 14 days before departure, you may be owed ${uk.symbol}${uk.bands.short}, ${uk.symbol}${uk.bands.medium} or ${uk.symbol}${uk.bands.long} under UK261, depending on the distance. Flights departing ${a.display} are covered whatever the airline. Delays caused by extraordinary circumstances, such as severe weather or air traffic control restrictions, do not qualify.`,
  });
  return faqs;
}

export default async function AirportDelayPage({ params }) {
  const { slug } = await params;
  const a = findAirport(slug);
  if (!a) notFound();

  const path = `/uk-airport-delays/${slug}/`;
  const url = absoluteUrl(path);
  const c = combined(a.arrivals);
  const months = [...a.byMonth];
  const worstMonth = [...months].sort((x, y) => combined(y) - combined(x))[0];
  const bestMonth = [...months].sort((x, y) => combined(x) - combined(y))[0];
  const worstAirline = [...a.airlines].sort((x, y) => combined(y) - combined(x))[0];
  const faqs = buildFaqs(a, worstMonth, worstAirline);
  const others = allAirports().filter((o) => o.slug !== slug);
  const routeCell = (r) => {
    const href = routeRentalLink(r.name, a.slug);
    return href ? <a href={href} className="text-sky-700 underline">{r.name}</a> : r.name;
  };
  const hasRentalLinks = [...a.worstRoutes, ...a.busiestRoutes].some((r) => routeRentalLink(r.name, a.slug));
  const trail = [
    { name: "Home", path: "/" },
    { name: "UK airport delays", path: "/uk-airport-delays/" },
    { name: a.display, path },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `${a.name} airport delays and cancellations, ${YEAR}`,
          description: `Share of scheduled arrivals at ${a.name} delayed 3 hours or more, and share cancelled, by airline, route and month ${IN_PERIOD}, derived from UK CAA punctuality statistics.`,
          url,
          temporalCoverage: COVERAGE,
          spatialCoverage: a.name,
          isBasedOn: SOURCE,
          creator: { "@type": "Organization", name: "AmIOwed" },
          isAccessibleForFree: true,
          keywords: ["UK airport delays", "flight delay statistics", "flight cancellation rate", "CAA punctuality data"],
          variableMeasured: [
            "share of scheduled arrivals delayed 3 hours or more (%)",
            "share of scheduled arrivals cancelled (%)",
            "average arrival delay (minutes)",
          ],
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="underline">Home</Link> / <Link href="/uk-airport-delays/" className="underline">UK airport delays</Link> / {a.display}
      </nav>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{a.display} Airport delays and cancellations in {YEAR}</h1>
      <p className="mt-4 text-lg text-slate-700">
        {fmt(a.arrivals.flights)} scheduled flights landed at {a.name} {IN_PERIOD}. {fmt(a.arrivals.late3h)} of them
        ({a.arrivals.pctLate3h.toFixed(2)}%) arrived 3 hours or more late and {fmt(a.arrivals.cancelled)} (
        {a.arrivals.pctCancelled.toFixed(2)}%) were cancelled: about <strong>1 in {oneIn(c)}</strong> flights. That
        ranks {a.display} {ordinal(a.rank)} of the {a.of} busiest UK airports for disruption, where 1st is the worst.
        {trend(a) && (
          <> In the same months of {trend(a).year} the rate was {trend(a).was.toFixed(2)}%, so it is {trend(a).up ? "up" : "down"} {Math.abs(trend(a).pct)}%{trend(a).up ? " on last year" : ""}.</>
        )}
      </p>
      <p className="mt-2 text-sm text-slate-600">Data: UK Civil Aviation Authority, {PERIOD}, scheduled flights.</p>

      <div className="mt-6 rounded-lg border border-sky-200 bg-sky-50 p-4 text-sm text-slate-800">
        <p className="font-semibold text-slate-900">Delayed at {a.display} right now?</p>
        <p className="mt-1">
          These figures cover {PERIOD}. For a flight today, <Link href="/flight-status/" className="text-sky-700 underline">look it up on our live flight status page</Link>,
          then <Link href="/#check" className="text-sky-700 underline">check what you are owed</Link> once it lands.
        </p>
        {airportRentalLink(a.slug) && (
          <p className="mt-2">
            Picking up a rental car at {a.display}? Our sister site lists{" "}
            <a href={airportRentalLink(a.slug)} className="text-sky-700 underline">what the rental desks at {a.display} charge on top of the rate</a>.
          </p>
        )}
      </div>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Key figures</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Average arrival delay: <strong>{a.arrivals.avgDelayMin} minutes</strong>.</li>
        <li>
          Worst month: <strong>{monthName(worstMonth.month)}</strong> ({combined(worstMonth).toFixed(2)}% late 3h+ or cancelled).
          Best month: <strong>{monthName(bestMonth.month)}</strong> ({combined(bestMonth).toFixed(2)}%).
        </li>
        {worstAirline && (
          <li>
            Highest rate among the larger airlines here: <strong>{worstAirline.name}</strong> ({combined(worstAirline).toFixed(2)}%).
          </li>
        )}
        {a.departures && (
          <li>
            Departures: {fmt(a.departures.flights)} scheduled flights left {a.display}; {a.departures.pctLate3h.toFixed(2)}% left 3 hours
            or more late and {a.departures.pctCancelled.toFixed(2)}% were cancelled. Average departure delay: {a.departures.avgDelayMin} minutes.
          </li>
        )}
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">By airline</h2>
      <p className="mt-2 text-slate-700">The largest airlines arriving at {a.display} (at least 1,000 arrivals), worst first.</p>
      <DelayTable
        caption={`${a.display} arrivals by airline, ${YEAR}`}
        rows={a.airlines}
        first="Airline"
        cell={(r) => {
          const p = airlineDelayPath(r.name);
          return p ? <Link href={p} className="text-sky-700 underline">{r.name}</Link> : r.name;
        }}
      />

      <h2 className="mt-10 text-xl font-semibold text-slate-900">By month</h2>
      <p className="mt-2 text-slate-700">Arrivals at {a.display} per month {IN_PERIOD}.</p>
      <DelayTable
        caption={`${a.display} arrivals by month, ${YEAR}`}
        rows={months.map((m) => ({ ...m, name: monthName(m.month) }))}
        first="Month"
        sort="none"
      />

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Routes with the most disruption</h2>
      <p className="mt-2 text-slate-700">
        Flights into {a.display} from routes with at least 300 arrivals {IN_PERIOD} ({a.routeCount} routes), worst first.
      </p>
      <DelayTable caption={`${a.display}: routes with the highest delay and cancellation rate, ${YEAR}`} rows={a.worstRoutes} first="Flying in from" cell={routeCell} />

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Busiest routes</h2>
      <DelayTable caption={`${a.display}: busiest routes, ${YEAR}`} rows={a.busiestRoutes} first="Flying in from" sort="none" cell={routeCell} />
      {hasRentalLinks && (
        <p className="mt-2 text-sm text-slate-600">Linked airports go to car rental fees there, on our sister site CarPriceRadar.</p>
      )}

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Questions</h2>
      <Faq faqs={faqs} />

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Method and source</h2>
      <p className="mt-2 text-slate-700">
        Source: UK Civil Aviation Authority, monthly &ldquo;Punctuality Statistics, Full Analysis&rdquo;, {PERIOD}
        (<a href={SOURCE} className="text-sky-700 underline" rel="noopener">CAA punctuality statistics {YEAR}</a>). Scheduled
        flights only. The 3-hour figure adds the CAA&rsquo;s 181 to 360 minutes and over 360 minutes late bands; the cancelled
        rate is cancelled flights divided by flown plus cancelled. Sister operators are merged under one brand. The CAA
        publishes the underlying data; this page is our own calculation. See the{" "}
        <Link href="/uk-flight-delay-statistics-2025/" className="text-sky-700 underline">UK-wide figures by airline and airport</Link>.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Other UK airports</h2>
      <ul className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        {others.map((o) => (
          <li key={o.slug}><Link href={`/uk-airport-delays/${o.slug}/`} className="text-sky-700 underline">{o.display}</Link></li>
        ))}
      </ul>
    </div>
  );
}
