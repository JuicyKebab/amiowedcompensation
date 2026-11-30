import Link from "next/link";
import Faq from "@/components/Faq";
import Byline from "@/components/Byline";
import JsonLd from "@/components/JsonLd";
import { AIRLINES } from "@/data/airlines";
import { getAirlineAdr, SCHEMES } from "@/lib/adr";
import { REASONS } from "@/lib/reasons";
import { SITE, absoluteUrl } from "@/lib/site";
import { VERIFIED } from "@/lib/rules";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

const PATH = "/flight-compensation-airline-rejected/";

export const metadata = {
  title: "Airline rejected your compensation claim? How to escalate (UK261 / EU261)",
  description:
    "The airline said no. Here's the real escalation ladder: get a final response, then free airline-funded ADR (AviationADR or CEDR), CAA PACT for airlines not in a scheme, and small claims as a last resort. Plus which ADR body each major airline uses.",
  alternates: { canonical: PATH },
};

// Outbound authority citations (dofollow — we're borrowing their E-E-A-T, not hiding from it).
const CITES = {
  caaAdr: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/alternative-dispute-resolution/",
  caaPact: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
  aviationadr: "https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/",
  cedr: "https://www.cedr-assist.com/consumer/aviation/overview/",
  citizens: "https://www.citizensadvice.org.uk/consumer/holiday-cancellations-and-compensation/if-your-flights-delayed-or-cancelled/",
  europaAir: "https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm",
  europaNeb: "https://transport.ec.europa.eu/transport-themes/passenger-rights/national-enforcement-bodies-neb_en",
  mcol: "https://www.gov.uk/make-court-claim-for-money",
  baNews: "https://www.paddleyourownkanoo.com/2026/11/04/british-airways-is-dumping-an-arbitration-service-that-made-it-pay-5-million-in-compensation-in-one-year/",
};

// Short, accurate rebuttals to the common refusals — each links the fuller per-cause page.
const REBUTTALS = [
  {
    reason: "“It was a technical / maintenance fault.”",
    anchor: "Technical fault compensation",
    slug: "technical-fault",
    verdict: "Usually still owed",
    text: "Routine technical and maintenance problems are inherent in running an airline, not an extraordinary circumstance — the European Court said so in Wallentin-Hermann (C-549/07) and van der Lans v KLM (C-257/14). “A technical issue” in vague terms is rarely enough to refuse you.",
  },
  {
    reason: "“Our staff were on strike.”",
    anchor: "Airline strike compensation",
    slug: "airline-strike",
    verdict: "Usually still owed",
    text: "A strike by the airline's own pilots or cabin crew — lawful (Airhelp v SAS, C-28/20) or wildcat (Krüsemann, C-195/17) — is part of normal operations, so compensation can still be due. This is different from a strike by people the airline doesn't employ.",
  },
  {
    reason: "“It was the weather.”",
    anchor: "Weather delay compensation",
    slug: "weather",
    verdict: "Often genuinely extraordinary",
    text: "Severe weather that makes the flight unsafe is usually an extraordinary circumstance, so cash compensation normally isn't owed — be realistic here. But the airline must prove the weather actually hit your flight and that it took all reasonable measures; if comparable flights operated, the defence can fail.",
  },
  {
    reason: "“Air-traffic control / an ATC strike caused it.”",
    anchor: "ATC strike compensation",
    slug: "atc-strike",
    verdict: "Usually genuinely extraordinary",
    text: "ATC is run by national authorities, not the airline, so an ATC decision or strike is normally outside its control and compensation usually isn't due. Your right to care and to a refund or re-routing still stands.",
  },
];

const FAQS = [
  {
    q: "The airline rejected my claim — what's my next step?",
    a: "Get the airline's final written answer (or wait out the 8-week deadlock). Then escalate for free to its CAA-approved ADR body — AviationADR or CEDR depending on the airline. ADR is free to you, funded by the airline, and the decision is binding on the airline if you accept it. If the airline is in no scheme, the CAA's PACT team can review it (but can't bind the airline), and small claims is the last resort.",
  },
  {
    q: "Does it cost me anything to use ADR?",
    a: "No. The CAA-approved ADR schemes are free for passengers to use — the airline funds the scheme. You keep 100% of any award, with no success fee.",
  },
  {
    q: "Is the ADR decision binding?",
    a: "If you accept the adjudicator's decision, the airline is required to follow it. The decision is generally final and can't be appealed — but if you don't accept it, you keep your right to go to court instead.",
  },
  {
    q: "How long does ADR take?",
    a: "The CAA says an ADR body will normally give you its decision within three months of receiving your complete complaint.",
  },
  {
    q: "What if my airline isn't in an ADR scheme?",
    a: "Joining is voluntary, and some airlines (for example Jet2, Lufthansa, Emirates and Aer Lingus, per the CAA's own complaints data) aren't in one. Then the CAA's Passenger Advice and Complaints Team (PACT) can review your complaint and raise it with the airline — but, unlike an ADR body, PACT can't make a binding decision. Small claims may be the route if the airline still refuses.",
  },
  {
    q: "What about EU flights?",
    a: "For an EU261 claim the equivalent step is the national enforcement body (NEB) in the EU country where the problem happened — the European Commission publishes the list. You normally complain to the airline first; the NEB then gives a (usually non-binding) opinion.",
  },
];

export default function RejectedPage() {
  const url = absoluteUrl(PATH);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Flight delay compensation", path: "/flight-delay-compensation/" },
    { name: "Airline rejected your claim", path: PATH },
  ];

  // Build the per-airline ADR mapping rows from verified data.
  const rows = AIRLINES.map((a) => ({ airline: a, ...getAirlineAdr(a.slug) }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">Home</Link> <span>/</span>{" "}
        <Link href="/flight-delay-compensation" className="hover:text-sky-700">Flight delay compensation</Link>{" "}
        <span>/</span> <span className="text-slate-700">Airline rejected your claim</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        The airline rejected your compensation claim — how to escalate
      </h1>
      <Byline className="mt-3" />

      <p className="mt-4 text-lg text-slate-700">
        A first “no” from the airline is not the end. Under UK261 and EU261 there is a clear, free escalation ladder
        above the airline's own complaints desk — independent dispute resolution that is funded by the airline and
        binding on it if you accept the outcome. This page walks the ladder in order, shows which body each major
        airline uses, and answers the refusals airlines lean on. (General information, not legal advice.)
      </p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/claim-letter" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Send the claim letter first</Link>
        <Link href="/#check" className="rounded-md border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:border-sky-600">Check what you're owed</Link>
      </div>

      {/* THE LADDER */}
      <h2 className="mt-10 text-2xl font-semibold text-slate-900">The escalation ladder</h2>
      <ol className="mt-4 space-y-5">
        <li className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Step 1 — Get a final response (deadlock)</p>
          <p className="mt-2 text-slate-700">
            Put the claim to the airline in writing and ask for its final answer. You can escalate to the airline's ADR
            body once it has given you a final response, or once it has gone <strong>eight weeks</strong> from your
            written complaint without resolving it — that's the “deadlock” point. Keep the airline's stated reason and
            proof of when you complained. Our{" "}
            <Link href="/claim-letter" className="text-sky-700 underline">free claim-letter template</Link> is the first move.
          </p>
        </li>

        <li className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Step 2 — Independent ADR (free, airline-funded, binding if you accept)</p>
          <p className="mt-2 text-slate-700">
            If the airline is in a CAA-approved <strong>Alternative Dispute Resolution (ADR)</strong> scheme, take the
            dispute there. There are two approved bodies — <strong>AviationADR</strong> and <strong>CEDR</strong> — and
            which one you use depends on the airline (see the table below). The facts that matter:
          </p>
          <ul className="mt-3 space-y-1.5 text-slate-700">
            <li>• <strong>Free to you.</strong> The scheme is funded by the airline; you keep 100% of any award.</li>
            <li>• <strong>Binding on the airline if you accept.</strong> Accept the adjudicator's decision and the airline must follow it; it's generally final and can't be appealed.</li>
            <li>• <strong>You keep your court option.</strong> If you don't accept the decision, you can still go to court.</li>
            <li>• <strong>Timeframe.</strong> The CAA says a decision normally comes within <strong>three months</strong> of a complete complaint.</li>
          </ul>
          <p className="mt-3 text-sm text-slate-500">
            Source: <a className="underline" href={CITES.caaAdr}>CAA — Alternative Dispute Resolution</a>.
          </p>
        </li>

        <li className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Step 3 — CAA PACT (if the airline isn't in an ADR scheme)</p>
          <p className="mt-2 text-slate-700">
            Joining an ADR scheme is voluntary, and some airlines aren't in one. If yours isn't, the CAA's{" "}
            <strong>Passenger Advice and Complaints Team (PACT)</strong> can review your complaint and raise it with the
            airline — once you've complained and either been refused or had no reply within eight weeks. Important
            limit: unlike an approved ADR body, <strong>PACT cannot make a binding decision</strong>. In the table below
            the airlines marked “CAA PACT” are the ones this applies to.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Source: <a className="underline" href={CITES.caaPact}>CAA — how the CAA can help</a>.
          </p>
        </li>

        <li className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Step 4 — Small claims court (last resort)</p>
          <p className="mt-2 text-slate-700">
            If ADR or PACT doesn't resolve it, you can sue for the compensation. In England &amp; Wales that's the online{" "}
            <a className="text-sky-700 underline" href={CITES.mcol}>Money Claim (MCOL) small-claims</a> process; Scotland
            uses <em>Simple Procedure</em> and Northern Ireland its own small-claims service. There's a time limit to
            start a court claim and it varies by UK nation, so check the deadline before you file. Citizens Advice has a
            plain-English walkthrough of the whole route.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Sources: <a className="underline" href={CITES.mcol}>GOV.UK — make a court claim for money</a>,{" "}
            <a className="underline" href={CITES.citizens}>Citizens Advice — if your flight's delayed or cancelled</a>.
          </p>
        </li>
      </ol>

      {/* EU NOTE */}
      <section className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="text-lg font-semibold text-slate-900">Flying on an EU261 claim instead?</h2>
        <p className="mt-2 text-slate-700">
          The UK ADR schemes above are for UK261. For an <strong>EU261</strong> claim, the equivalent of Step 2/3 is the{" "}
          <strong>national enforcement body (NEB)</strong> in the EU country where the disruption happened. You complain
          to the airline first; the NEB then gives a (usually non-binding) opinion. The European Commission publishes
          the NEB contact list.
        </p>
        <p className="mt-3 text-sm text-slate-500">
          Sources: <a className="underline" href={CITES.europaAir}>europa.eu — air passenger rights</a>,{" "}
          <a className="underline" href={CITES.europaNeb}>europa.eu — national enforcement bodies</a>.
        </p>
      </section>

      {/* PER-AIRLINE MAPPING */}
      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Which ADR body does each airline use?</h2>
      <p className="mt-3 text-slate-700">
        The escalation body depends on the airline. This is mapped from each scheme's own published member list and the
        CAA's complaints data (verified {VERIFIED}; the British Airways change is dated separately below).
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-slate-600">
              <th className="p-2.5">Airline</th>
              <th className="p-2.5">UK ADR body</th>
              <th className="p-2.5">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 align-top">
            {rows.map(({ airline, scheme, changing, note }) => (
              <tr key={airline.slug}>
                <td className="p-2.5 font-medium text-slate-900">
                  <Link href={`/${airline.slug}-flight-delay-compensation/`} className="text-sky-700 hover:underline">
                    {airline.name}
                  </Link>
                </td>
                <td className="p-2.5">
                  <span className="whitespace-nowrap font-medium text-slate-800">{scheme.name}</span>
                  {changing && <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-900">changing</span>}
                </td>
                <td className="p-2.5 text-slate-600">{note || (scheme.approved ? "Member of this approved ADR scheme." : "")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-500">
        <strong>British Airways is changing.</strong> BA is currently with CEDR, but in November 2026 it announced it is
        leaving CEDR, with new complaints expected to move to AviationADR from 1 January 2027. Confirm which body is
        handling complaints at the time you escalate (reported{" "}
        <a className="underline" href={CITES.baNews}>4 November 2026</a>).
      </p>
      <p className="mt-2 text-sm text-slate-500">
        Scheme member lists: <a className="underline" href={CITES.aviationadr}>AviationADR</a>,{" "}
        <a className="underline" href={CITES.cedr}>CEDR</a>. Airlines shown as “{SCHEMES.pact.name}” are not in an
        approved scheme per the CAA's complaints data.
      </p>

      {/* REBUTTALS */}
      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Answering the reason the airline gave</h2>
      <p className="mt-3 text-slate-700">
        Airlines refuse with a handful of stock reasons. Here's how each one actually holds up — be honest with
        yourself, because some rejections are genuinely valid. Each links the full breakdown.
      </p>
      <div className="mt-4 space-y-3">
        {REBUTTALS.map((r) => (
          <div key={r.slug} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-900">{r.reason}</span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">{r.verdict}</span>
            </div>
            <p className="mt-2 text-slate-700">{r.text}</p>
            <Link href={`/flight-delay-compensation/${r.slug}/`} className="mt-2 inline-block text-sm text-sky-700 underline">
              {r.anchor} →
            </Link>
          </div>
        ))}
      </div>
      <p className="mt-3 text-slate-700">
        See every cause and how each is treated on the{" "}
        <Link href="/flight-delay-compensation#reasons" className="text-sky-700 underline">compensation-by-cause hub</Link>.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-slate-900">Common questions</h2>
      <Faq faqs={FAQS} />

      <p className="mt-8 text-sm text-slate-500">
        {SITE.name} gives general information on air passenger rights, not legal advice, and is independent — not a claim
        agency. ADR and small claims are free routes you can take yourself and keep the full payout; a claim agency can
        file for you for a success fee. Your choice.
      </p>

      <section className="mt-10 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <h2 className="text-xl font-semibold text-slate-900">Start with a clean, cited claim letter</h2>
        <p className="mt-1 text-sm text-slate-600">A clear first letter makes the escalation stronger. Send it, then escalate if the airline says no.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <Link href="/claim-letter" className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">Free claim letter template</Link>
          <Link href="/flight-delay-compensation" className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:border-sky-600">Compensation by airline</Link>
        </div>
      </section>

      <JsonLd data={articleJsonLd({ url, headline: "The airline rejected your compensation claim — how to escalate", description: metadata.description, modified: VERIFIED })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(FAQS)} />
    </div>
  );
}
