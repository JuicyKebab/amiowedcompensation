import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import DelayTable from "@/components/DelayTable";
import { breadcrumbJsonLd } from "@/lib/schema";
import { YEAR, allAirports } from "@/lib/airportDelays";

export const metadata = {
  title: `UK airport delays ${YEAR}: all 17 major airports`,
  description: `How often flights at Heathrow, Gatwick, Manchester and 14 other UK airports landed 3 hours or more late or were cancelled in ${YEAR}, from UK CAA data.`,
  alternates: { canonical: "/uk-airport-delays/" },
};

export default function AirportDelaysHub() {
  const airports = allAirports();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "UK airport delays", path: "/uk-airport-delays/" }])} />
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">UK airport delays in {YEAR}</h1>
      <p className="mt-4 text-lg text-slate-700">
        Every UK airport with at least 10,000 scheduled arrivals in {YEAR}, ranked by the share of flights that landed
        3 hours or more late or were cancelled. Open an airport for its airlines, routes and months.
      </p>
      <DelayTable
        caption={`UK airports by delay and cancellation rate, ${YEAR}`}
        rows={airports.map((a) => ({ ...a.arrivals, name: a.display, slug: a.slug }))}
        first="Airport"
        cell={(r) => <Link href={`/uk-airport-delays/${r.slug}/`} className="text-sky-700 underline">{r.name}</Link>}
      />
      <p className="mt-6 text-slate-700">
        Source: UK Civil Aviation Authority punctuality statistics, {YEAR}. Figures by airline are on the{" "}
        <Link href="/uk-flight-delay-statistics-2025/" className="text-sky-700 underline">UK flight delay statistics page</Link>.
        Was your flight one of them? <Link href="/#check" className="text-sky-700 underline">Check what you are owed</Link>.
      </p>
    </div>
  );
}
