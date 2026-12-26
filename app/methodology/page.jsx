import { RULES, VERIFIED } from "@/lib/rules";

export const metadata = {
  title: "Methodology: how we calculate compensation",
  description: "How our checker decides eligibility and amounts under UK261/EU261, our data sources, and the honest limits.",
  alternates: { canonical: "/methodology/" },
};

export default function Methodology() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Methodology</h1>
      <p className="mt-4 text-lg text-slate-700">How the verdict is produced, and where its limits are. (As of {VERIFIED}.)</p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Eligibility</h2>
      <p className="mt-2 text-slate-700">
        The rule follows the departure region. A flight out of the UK is judged under UK261 and one out of the EU under
        EU261; a flight into the UK or EU on a UK or EU airline counts too. A claim is likely once the arrival delay hits
        3 hours or more (or the flight was cancelled with under 14 days&rsquo; notice) and the cause was something the
        airline could control.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Amounts</h2>
      <p className="mt-2 text-slate-700">
        The payout is fixed by great-circle distance, not by ticket price: {RULES.UK261.symbol}{RULES.UK261.bands.short}/{RULES.UK261.symbol}{RULES.UK261.bands.medium}/{RULES.UK261.symbol}{RULES.UK261.bands.long} under UK261 and {RULES.EU261.symbol}{RULES.EU261.bands.short}/{RULES.EU261.symbol}{RULES.EU261.bands.medium}/{RULES.EU261.symbol}{RULES.EU261.bands.long} under EU261, for the up-to-1,500 km, 1,500–3,500 km and over-3,500 km bands. A 3–4 hour delay on the longest band can be halved.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Data sources</h2>
      <p className="mt-2 text-slate-700">
        The rules come from the UK CAA and EU Regulation 261/2004. Live flight status comes from a third-party aviation
        data provider and reaches recent flights. Distances are computed from published airport coordinates.
      </p>

      <h2 id="delay-statistics" className="mt-8 scroll-mt-20 text-xl font-semibold text-slate-900">Airport and airline delay statistics</h2>
      <p className="mt-2 text-slate-700">
        The delay figures on our airport and statistics pages come from the UK Civil Aviation Authority&rsquo;s
        &ldquo;Punctuality Statistics, Full Analysis&rdquo; files. We count scheduled flights only, not charters. A flight
        counts as 3 hours late when it arrived more than 180 minutes after its scheduled time, which is the CAA&rsquo;s
        own banding. Cancellations are a share of planned arrivals, so cancelled flights are added back to the total
        before dividing. Average delays are weighted by the number of flights.
      </p>
      <p className="mt-2 text-slate-700">
        An airport is included if it had at least 10,000 scheduled arrivals a year, scaled down for part-year figures
        (8,333 for January to October). Year-on-year comparisons use the same months of both years. The CAA
        records the time the aircraft reaches its stand, which is close to, but not exactly, the &ldquo;doors open&rdquo; moment used for
        compensation, so treat these as statistics rather than a ruling on any single flight.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Honest limits</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
        <li>The live lookup reaches back roughly six months; for anything older, use the manual calculator.</li>
        <li>We can&rsquo;t see the airline&rsquo;s reason, so an &ldquo;extraordinary circumstances&rdquo; defence can sink an otherwise-eligible claim. Treat the verdict as a likelihood, not a guarantee.</li>
        <li>Amounts and rules move (EU261 is under review), so we date every figure and re-verify it.</li>
      </ul>
    </div>
  );
}
