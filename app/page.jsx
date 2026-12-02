import Link from "next/link";
import FlightCheck from "@/components/FlightCheck";
import Calculator from "@/components/Calculator";
import { AIRLINES, pageSlug } from "@/data/airlines";
import { RULES } from "@/lib/rules";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const uk = RULES.UK261, eu = RULES.EU261;
  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="py-12 sm:py-16">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Was your flight delayed or cancelled? See what you&rsquo;re owed.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Put your flight through the UK261 and EU261 rules and see where it lands. Qualify, and you could be owed {uk.symbol}{uk.bands.short}–{uk.symbol}{uk.bands.long} or {eu.symbol}{eu.bands.short}–{eu.symbol}{eu.bands.long}. We put the free do-it-yourself route right next to the paid one, so you can weigh them yourself. No account.
        </p>
      </section>

      <section id="check" className="scroll-mt-4">
        <h2 className="text-xl font-semibold text-slate-900">Check a flight (last ~6 months)</h2>
        <p className="mt-1 text-sm text-slate-500">Enter the flight number and date — we pull the live status.</p>
        <div className="mt-4"><FlightCheck /></div>
      </section>

      <section id="calculator" className="mt-12 scroll-mt-4">
        <h2 className="text-xl font-semibold text-slate-900">Or work it out by route</h2>
        <p className="mt-1 text-sm text-slate-500">For older flights, enter your route and how long you were delayed.</p>
        <div className="mt-4"><Calculator /></div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold text-slate-900">Compensation by airline</h2>
          <Link href="/flight-delay-compensation" className="text-sm font-medium text-sky-700 hover:underline">Flight delay compensation by airline →</Link>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AIRLINES.map((a) => (
            <li key={a.slug} className="rounded-lg border border-slate-200 bg-white p-4">
              <span className="font-medium text-slate-900">{a.name} compensation</span>
              <span className="mt-1.5 flex flex-wrap gap-x-2 text-sm">
                <Link href={`/${pageSlug(a, "delay")}/`} className="inline-flex min-h-11 items-center px-2 text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">delay compensation →</Link>
                {/* jet2-flight-cancellation-compensation redirect naar de delay-variant
                    (worker.js, GSC-cannibalisatie 27 okt) -- geen eigen link meer. */}
                {a.slug !== "jet2" && (
                  <Link href={`/${pageSlug(a, "cancellation")}/`} className="inline-flex min-h-11 items-center px-2 text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">cancellation compensation →</Link>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Know the rules</h2>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/uk261" className="rounded-md border border-slate-200 bg-white px-4 py-2 hover:border-sky-600">UK261 explained</Link>
          <Link href="/eu261" className="rounded-md border border-slate-200 bg-white px-4 py-2 hover:border-sky-600">EU261 explained</Link>
          <Link href="/uk261-vs-eu261" className="rounded-md border border-slate-200 bg-white px-4 py-2 hover:border-sky-600">UK261 vs EU261</Link>
        </div>
      </section>
    </div>
  );
}
