import Link from "next/link";
import DelayTable from "@/components/DelayTable";
import Byline from "@/components/Byline";
import JsonLd from "@/components/JsonLd";
import data from "@/data/route-ranking-2026.json";
import { allAirports } from "@/lib/airportDelays";
import { absoluteUrl } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";

const UPDATED = "2026-12-26";
const SOURCE = "https://www.caa.co.uk/data-and-analysis/uk-aviation-market/flight-punctuality/uk-flight-punctuality-statistics/2026/";
const airportSlugs = new Set(allAirports().map((a) => a.slug));
const fmt = (n) => n.toLocaleString("en-GB");
const top = data.worst[0];

export const metadata = {
  title: `Most delayed flight routes into the UK in ${data.year}`,
  description: `The ${data.worst.length} UK routes with the highest share of flights cancelled or landing 3+ hours late, ${data.period}, from UK CAA data. ${top.name} tops the list at ${(top.pctLate3h + top.pctCancelled).toFixed(1)}%.`,
  alternates: { canonical: "/uk-flight-delays-by-route/" },
};

const cell = (r) =>
  airportSlugs.has(r.toSlug) ? (
    <>
      {r.from} to <Link href={`/uk-airport-delays/${r.toSlug}/`} className="text-sky-700 underline">{r.to}</Link>
    </>
  ) : (
    r.name
  );

export default function RouteRanking() {
  const url = absoluteUrl("/uk-flight-delays-by-route/");
  const trail = [
    { name: "Home", path: "/" },
    { name: "UK airport delays", path: "/uk-airport-delays/" },
    { name: "Delays by route", path: "/uk-flight-delays-by-route/" },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="underline">Home</Link> / <Link href="/uk-airport-delays/" className="underline">UK airport delays</Link> / Delays by route
      </nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">The most delayed flight routes into the UK in {data.year}</h1>
      <Byline className="mt-3" updated={UPDATED} />
      <p className="mt-4 text-lg text-slate-700">
        We ranked all {fmt(data.routeCount)} routes into UK airports with at least {fmt(data.minArrivals)} scheduled
        arrivals between January and October {data.year} by the share of flights that were cancelled or landed 3 hours or
        more late. {top.name} comes out worst: {(top.pctLate3h + top.pctCancelled).toFixed(2)}% of its{" "}
        {fmt(top.flights + top.cancelled)} planned arrivals.
      </p>

      <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800">
        <p>
          <strong>A high rate doesn&rsquo;t always mean you&rsquo;re owed money.</strong> The CAA figures don&rsquo;t record
          why a flight was disrupted. Small island routes such as Tiree and Barra are exposed to weather, and routes from
          the Gulf and Middle East can be hit by airspace closures. Both usually count as{" "}
          <Link href="/flight-delay-compensation/extraordinary-circumstances/" className="text-sky-700 underline">extraordinary circumstances</Link>.
          A technical fault or crew shortage on the same route usually does pay.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">The {data.worst.length} worst routes overall</h2>
      <p className="mt-2 text-slate-700">Cancellations and 3-hour delays combined, worst first.</p>
      <DelayTable caption={`Most disrupted routes into the UK, ${data.period}`} rows={data.worst} first="Route" cell={cell} />

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Routes with the most cancellations</h2>
      <DelayTable caption={`Routes into the UK with the highest cancellation rate, ${data.period}`} rows={data.mostCancelled} first="Route" sort="none" cell={cell} />

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Routes most often 3 hours late</h2>
      <p className="mt-2 text-slate-700">
        A 3-hour arrival delay is the point where UK261 compensation starts, so these are the routes where a delay claim
        is most likely to come up.
      </p>
      <DelayTable caption={`Routes into the UK most often 3 hours late, ${data.period}`} rows={data.mostLate} first="Route" sort="none" cell={cell} />

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Were you on one of these flights?</h2>
      <p className="mt-2 text-slate-700">
        If your flight left the UK, or landed in the UK on a UK or EU airline, you could be owed £220 to £520 under{" "}
        <Link href="/uk261/" className="text-sky-700 underline">UK261</Link>. <Link href="/#check" className="text-sky-700 underline">Check your flight</Link>{" "}
        or use the <Link href="/claim-letter/" className="text-sky-700 underline">free claim letter</Link>.
      </p>

      <p className="mt-8 text-sm text-slate-500">
        Source: UK Civil Aviation Authority, monthly &ldquo;Punctuality Statistics, Full Analysis&rdquo;, {data.period}{" "}
        (<a href={SOURCE} className="underline" rel="noopener">CAA punctuality statistics {data.year}</a>). Scheduled
        arrivals only. A route is one origin airport into one UK airport. How we calculate the figures is on the{" "}
        <Link href="/methodology/#delay-statistics" className="underline">methodology page</Link>.
      </p>

      <JsonLd data={articleJsonLd({ url, headline: `The most delayed flight routes into the UK in ${data.year}`, description: metadata.description, modified: UPDATED })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </div>
  );
}
