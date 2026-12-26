import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import DelayTable from "@/components/DelayTable";
import { breadcrumbJsonLd } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import { YEAR, PERIOD, COVERAGE, IN_PERIOD, MIN_ARRIVALS, trend, allAirports } from "@/lib/airportDelays";

export const metadata = {
  title: `UK airport delays ${YEAR}: all 17 major airports`,
  description: `How often flights at Heathrow, Gatwick, Manchester and 14 other UK airports landed 3 hours or more late or were cancelled ${IN_PERIOD}, from UK CAA data.`,
  alternates: { canonical: "/uk-airport-delays/" },
};

export default function AirportDelaysHub() {
  const airports = allAirports();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "UK airport delays", path: "/uk-airport-delays/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `UK airport delays and cancellations by airport, ${YEAR}`,
          description: `Share of scheduled arrivals delayed 3 hours or more, and share cancelled, at the ${airports.length} UK airports with at least 10,000 scheduled arrivals ${IN_PERIOD}, derived from UK CAA punctuality statistics.`,
          url: absoluteUrl("/uk-airport-delays/"),
          temporalCoverage: COVERAGE,
          spatialCoverage: "United Kingdom",
          isBasedOn: "https://www.caa.co.uk/data-and-analysis/uk-aviation-market/flight-punctuality/uk-flight-punctuality-statistics/2026/",
          creator: { "@type": "Organization", name: "AmIOwed" },
          isAccessibleForFree: true,
          keywords: ["UK airport delays", "flight delay statistics", "flight cancellation rate", "CAA punctuality data"],
          variableMeasured: [
            "share of scheduled arrivals delayed 3 hours or more (%)",
            "share of scheduled arrivals cancelled (%)",
          ],
        }}
      />
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">UK airport delays in {YEAR}</h1>
      <p className="mt-4 text-lg text-slate-700">
        Every UK airport with at least {MIN_ARRIVALS.toLocaleString("en-GB")} scheduled arrivals {IN_PERIOD}, ranked by the share of flights that landed
        3 hours or more late or were cancelled. Open an airport for its airlines, routes and months.
      </p>
      {(() => {
        const t = airports.map((x) => ({ x, t: trend(x) })).filter((r) => r.t);
        if (!t.length) return null;
        const worse = t.filter((r) => r.t.up).length;
        const top = [...t].sort((p, q) => q.t.pct - p.t.pct)[0];
        return (
          <p className="mt-3 text-slate-700">
            Compared with the same months of {t[0].t.year}, {worse} of {t.length} airports got worse. The biggest rise
            was at {top.x.display}, from {top.t.was.toFixed(2)}% to {top.t.now.toFixed(2)}% of arrivals 3 hours late or
            cancelled.
          </p>
        );
      })()}
      <DelayTable
        caption={`UK airports by delay and cancellation rate, ${YEAR}`}
        rows={airports.map((a) => ({ ...a.arrivals, name: a.display, slug: a.slug }))}
        first="Airport"
        cell={(r) => <Link href={`/uk-airport-delays/${r.slug}/`} className="text-sky-700 underline">{r.name}</Link>}
      />
      <p className="mt-6 text-slate-700">
        Source: UK Civil Aviation Authority punctuality statistics, {PERIOD}. Figures by airline are on the{" "}
        <Link href="/uk-flight-delay-statistics-2025/" className="text-sky-700 underline">UK flight delay statistics page</Link>.
        The worst individual routes are on the <Link href="/uk-flight-delays-by-route/" className="text-sky-700 underline">UK flight delays by route</Link> page. Was your flight one of them? <Link href="/#check" className="text-sky-700 underline">Check what you are owed</Link>.
      </p>
    </div>
  );
}
