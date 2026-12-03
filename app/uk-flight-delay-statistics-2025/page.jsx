import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/site";
import stats from "@/data/delay-stats-2025.json";

export const metadata = {
  title: "UK flight delay statistics 2025 by airline",
  description:
    "Which airlines and UK airports had the most 3-hour delays and cancellations in 2025? Rankings built from the UK CAA's punctuality data for 929,898 scheduled arrivals.",
  alternates: { canonical: "/uk-flight-delay-statistics-2025/" },
};

const SOURCE = "https://www.caa.co.uk/data-and-analysis/uk-aviation-market/flight-punctuality/uk-flight-punctuality-statistics/2025/";
const fmt = (n) => n.toLocaleString("en-GB");
const oneIn = (pct) => Math.round(100 / pct);

function Table({ caption, rows, first }) {
  const sorted = [...rows].sort((a, b) => b.pctLate3h + b.pctCancelled - (a.pctLate3h + a.pctCancelled));
  return (
    <div className="mt-4 overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-slate-300 text-slate-700">
            <th scope="col" className="py-2 pr-3">{first}</th>
            <th scope="col" className="py-2 pr-3 text-right">Arrivals</th>
            <th scope="col" className="py-2 pr-3 text-right">3h+ late</th>
            <th scope="col" className="py-2 pr-3 text-right">Cancelled</th>
            <th scope="col" className="py-2 pr-3 text-right">Combined</th>
            <th scope="col" className="py-2 text-right">Avg delay</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => {
            const comb = +(r.pctLate3h + r.pctCancelled).toFixed(2);
            return (
              <tr key={r.name} className="border-b border-slate-200">
                <th scope="row" className="py-2 pr-3 font-medium text-slate-900">{r.name}</th>
                <td className="py-2 pr-3 text-right tabular-nums">{fmt(r.flights)}</td>
                <td className="py-2 pr-3 text-right tabular-nums">{r.pctLate3h.toFixed(2)}%</td>
                <td className="py-2 pr-3 text-right tabular-nums">{r.pctCancelled.toFixed(2)}%</td>
                <td className="py-2 pr-3 text-right font-semibold tabular-nums">{comb.toFixed(2)}%</td>
                <td className="py-2 text-right tabular-nums">{r.avgDelayMin} min</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function Stats() {
  const { total, airlines, airports } = stats;
  const combined = (r) => r.pctLate3h + r.pctCancelled;
  const worstAl = [...airlines].sort((a, b) => combined(b) - combined(a))[0];
  const bestAl = [...airlines].sort((a, b) => combined(a) - combined(b))[0];
  const late3 = [...airlines].sort((a, b) => b.pctLate3h - a.pctLate3h)[0];
  const canc = [...airlines].sort((a, b) => b.pctCancelled - a.pctCancelled)[0];
  const apLate = [...airports].sort((a, b) => b.pctLate3h - a.pctLate3h)[0];
  const apCanc = [...airports].sort((a, b) => b.pctCancelled - a.pctCancelled)[0];
  const totalCombined = total.pctLate3h + total.pctCancelled;
  const url = absoluteUrl("/uk-flight-delay-statistics-2025/");

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "UK flight delay and cancellation rates by airline and airport, 2025",
          description: "Share of scheduled UK arrivals delayed 3 hours or more, and share cancelled, by airline and airport in 2025, derived from UK CAA punctuality statistics.",
          url,
          temporalCoverage: "2025-01/2025-12",
          spatialCoverage: "United Kingdom",
          isBasedOn: SOURCE,
          creator: { "@type": "Organization", name: "AmIOwed" },
        }}
      />
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        UK flight delay and cancellation statistics 2025
      </h1>
      <p className="mt-4 text-lg text-slate-700">
        We rebuilt the UK Civil Aviation Authority&rsquo;s 2025 punctuality data around the one number that decides
        compensation: how often a flight arrives 3 hours or more late, or does not fly at all. Across{" "}
        {fmt(total.flights)} scheduled arrivals, about 1 in {oneIn(totalCombined)} hit that line.
      </p>
      <p className="mt-2 text-sm text-slate-600">Published 3 December 2026. Data: UK CAA, calendar year 2025.</p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Key findings</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>
          <strong>{fmt(total.late3h)}</strong> scheduled arrivals ({total.pctLate3h}%) landed 3 hours or more late, and{" "}
          <strong>{fmt(total.cancelled)}</strong> ({total.pctCancelled}%) were cancelled.
        </li>
        <li>
          The airline with the highest combined rate was <strong>{worstAl.name}</strong> ({combined(worstAl).toFixed(2)}%).
          The lowest was <strong>{bestAl.name}</strong> ({combined(bestAl).toFixed(2)}%).
        </li>
        <li>
          Most 3-hour delays, as a share of flights: <strong>{late3.name}</strong> ({late3.pctLate3h}%). Most cancellations:{" "}
          <strong>{canc.name}</strong> ({canc.pctCancelled}%).
        </li>
        <li>
          Airports: <strong>{apLate.name}</strong> had the highest 3-hour delay rate ({apLate.pctLate3h}%) and{" "}
          <strong>{apCanc.name}</strong> the highest cancellation rate ({apCanc.pctCancelled}%).
        </li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">By airline</h2>
      <p className="mt-2 text-slate-700">
        Airlines with at least 10,000 scheduled UK arrivals in 2025, ranked by the combined rate. Sister operators are
        merged under one brand, for example easyJet UK and easyJet Europe.
      </p>
      <Table caption="UK arrivals by airline, 2025: 3-hour delay and cancellation rates" rows={airlines} first="Airline" />

      <h2 className="mt-10 text-xl font-semibold text-slate-900">By UK airport</h2>
      <p className="mt-2 text-slate-700">
        Airports with at least 10,000 scheduled arrivals, same measures. This is arrivals into the UK airport, so an
        airport&rsquo;s figure reflects the airlines and routes that use it.
      </p>
      <Table caption="UK arrivals by airport, 2025: 3-hour delay and cancellation rates" rows={airports} first="Airport" />

      <h2 className="mt-10 text-xl font-semibold text-slate-900">What these numbers do and do not mean</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>
          A 3-hour arrival delay is the threshold for UK261 and EU261 compensation, but not every delay or cancellation
          pays out. Weather, air traffic control strikes and similar &ldquo;extraordinary circumstances&rdquo; can remove the
          right, and a cancellation announced more than 14 days ahead usually does too. Read{" "}
          <Link href="/flight-delay-compensation" className="text-sky-700 underline">our guide to extraordinary circumstances</Link>.
        </li>
        <li>
          Loganair flies almost only domestic UK routes, and and Aberdeen and Glasgow, two of its main bases, sit high in the
          cancellation table. Short domestic flights sit in the lowest compensation band, so a high rate here does not
          mean high payouts.
        </li>
        <li>These are flights arriving at 25 UK airports. Departures, and flights between two non-UK airports, are not in this data.</li>
        <li>Rates are small percentages of large numbers, so a gap of a few tenths of a point between two airlines is not a ranking you should book on.</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Method and source</h2>
      <p className="mt-2 text-slate-700">
        Source: UK Civil Aviation Authority, &ldquo;Annual Punctuality Statistics, Full Analysis, Arrival and Departure&rdquo;
        for 2025 (<a href={SOURCE} className="text-sky-700 underline" rel="noopener">CAA punctuality statistics 2025</a>).
        We kept scheduled (not charter) arrivals only. For each airline or airport we added up flights matched to a
        scheduled arrival, flights cancelled, and the flights in the CAA&rsquo;s 181 to 360 minutes late and over 360
        minutes late bands, weighting each row by its number of flights. The cancelled rate is cancelled flights divided
        by matched plus cancelled. The combined rate is the sum of the two. The CAA publishes the underlying data;
        this page is our own calculation, and any error in it is ours.
      </p>
      <p className="mt-3 text-slate-700">
        Citing this page? Please link to <span className="font-mono text-sm">{url}</span> and credit the UK CAA as the data source.
      </p>

      <div className="mt-10 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">Was your flight one of them?</p>
        <p className="mt-1">
          <Link href="/#check" className="text-sky-700 underline">Check what you are owed</Link>, or send the{" "}
          <Link href="/claim-letter" className="text-sky-700 underline">free claim letter</Link> yourself and keep the full payout.
        </p>
      </div>
    </div>
  );
}
