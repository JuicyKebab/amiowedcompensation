import Link from "next/link";
import { RULES } from "@/lib/rules";
import { REASONS } from "@/lib/reasons";

// Pillar body for /uk261 and /eu261. Article numbers refer to Regulation (EC) 261/2004; UK261 is the
// same text retained in UK law (Air Passenger Rights (Amendment) (EU Exit) Regulations 2019), so the
// thresholds below are identical and only scope, currency and escalation differ.
// Real case law only: Sturgeon (C-402/07, C-432/07) 3h delay = compensation; Germanwings v Henning
// (C-452/13) arrival = first door opened; Folkerts (C-11/11) connections judged at final destination.

const T = "w-full min-w-[520px] border-collapse text-left text-sm";
const TH = "border-b border-slate-300 py-2 pr-3 font-semibold text-slate-700";
const TD = "border-b border-slate-200 py-2 pr-3 align-top text-slate-700";

function Table({ label, head, rows }) {
  return (
    <div className="mt-4 overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
      <table className={T}>
        <caption className="sr-only">{label}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col" className={TH}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={TD}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const H2 = ({ id, children }) => <h2 id={id} className="mt-12 scroll-mt-20 text-2xl font-semibold text-slate-900">{children}</h2>;
const P = ({ children }) => <p className="mt-3 text-pretty text-slate-700">{children}</p>;

const SCOPE = {
  UK261: {
    rows: [
      ["Flight departs from a UK airport", "Any airline", "Covered"],
      ["Flight arrives in the UK from outside the UK", "UK or EU airline", "Covered"],
      ["Flight arrives in the UK from outside the UK", "Non-UK, non-EU airline", "Not covered by UK261"],
      ["Flight departs from the EU to the UK", "Any airline", "Covered by EU261 instead"],
    ],
    note: "Some flights are covered by both, such as a British Airways flight from Madrid to London. You'll only be paid once for the same disruption, though.",
  },
  EU261: {
    rows: [
      ["Flight departs from an EU airport (plus Iceland, Norway, Switzerland)", "Any airline", "Covered"],
      ["Flight arrives in the EU from outside the EU", "EU airline", "Covered"],
      ["Flight arrives in the EU from outside the EU", "Non-EU airline (including UK airlines)", "Not covered by EU261"],
      ["Flight departs from the UK", "Any airline", "Covered by UK261 instead"],
    ],
    note: "Since Brexit, UK airlines count as non-EU airlines for EU261. So a British Airways flight from New York to Paris isn't covered by either scheme, while the same route on Air France falls under EU261.",
  },
};

const ESCALATE = {
  UK261: [
    ["1. The airline", "Write to the airline, quote UK261 and give the flight number, date and how late you arrived. Most airlines have an online claim form. Give them up to 8 weeks."],
    ["2. ADR scheme", "If the airline refuses or doesn't answer, go to its alternative dispute resolution (ADR) scheme. Most UK airlines belong to AviationADR. It costs passengers nothing, and the airline has to accept the decision."],
    ["3. CAA", "If the airline isn't in an ADR scheme, the CAA's Passenger Advice and Complaints Team (PACT) can look at your complaint, although it can't make the airline pay."],
    ["4. Small claims court", "Money Claim Online in England and Wales, Simple Procedure in Scotland, or the Small Claims Court in Northern Ireland. There's a court fee, which you can add to your claim."],
  ],
  EU261: [
    ["1. The airline", "Write to the airline, quote Regulation (EC) 261/2004 and give the flight number, date and how late you arrived. Most airlines have an online claim form."],
    ["2. National enforcement body", "If the airline refuses, complain to the national enforcement body in the country where the problem happened (usually the departure airport). Some countries also have a dispute body for passengers, such as the söp in Germany."],
    ["3. European Small Claims Procedure", "Claims up to €5,000 can go through the European Small Claims Procedure. It's handled in writing, so there's no need to travel to a court. You can bring it in the country of departure or the country of arrival."],
  ],
};

const LIMITS = {
  UK261: "6 years in England, Wales and Northern Ireland, 5 years in Scotland. The Court of Appeal confirmed the 6-year limit in Dawson v Thomson Airways (2014).",
  EU261: "This comes from the national law of the country where you bring the claim, so it varies: 3 years in Germany, for example, and 5 years in France. A reform agreed in 2026 would bring in a 9-month limit, but it isn't in force yet.",
};

export default function RegimeGuide({ regime }) {
  const r = RULES[regime];
  const s = r.symbol, b = r.bands;
  const half = Math.round(b.long / 2);
  const other = regime === "UK261" ? "EU261" : "UK261";
  const sc = SCOPE[regime];

  return (
    <>
      <nav aria-label="On this page" className="mt-8 rounded-xl border border-slate-200 bg-white p-4 text-sm">
        <p className="font-semibold text-slate-900">On this page</p>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">
          {[["covered", "Which flights are covered?"], ["amounts", "How much compensation?"], ["delays", "When does a delay count?"], ["cancellations", "Cancellations and notice"], ["care", "Meals, hotels and refunds"], ["exceptions", "When the airline doesn't pay"], ["claim", "How to claim"], ["limits", "How long you have"]].map(([id, t]) => (
            <li key={id}><a href={`#${id}`} className="text-sky-700 underline">{t}</a></li>
          ))}
        </ul>
      </nav>

      <H2 id="covered">Which flights does {regime} cover?</H2>
      <P>It comes down to where the flight left from and which airline operated it. Your nationality and where you live don't come into it.</P>
      <Table label={`Flights covered by ${regime}`} head={["Route", "Airline", regime]} rows={sc.rows} />
      <P>{sc.note}</P>

      <H2 id="amounts">How much {regime} compensation can you get?</H2>
      <P>The amount is set by how far you flew. What you paid for the ticket makes no difference. Distance is measured in a straight line from the departure airport to your final destination.</P>
      <Table
        label={`${regime} compensation amounts`}
        head={["Flight distance", "Compensation", "Halved if..."]}
        rows={[
          ["Up to 1,500 km", `${s}${b.short}`, `${s}${Math.round(b.short / 2)} if you were re-routed and arrived less than 2 hours late`],
          ["1,500 to 3,500 km", `${s}${b.medium}`, `${s}${Math.round(b.medium / 2)} if you were re-routed and arrived less than 3 hours late`],
          ["Over 3,500 km", `${s}${b.long}`, `${s}${half} if you were re-routed and arrived less than 4 hours late, or your flight was 3 to 4 hours late`],
        ]}
      />
      <P>To give you an idea, London to Paris or Dublin sits in the first band, London to Tenerife or Athens in the second and London to New York or Dubai in the third. On the longest band, a delay of 3 to 4 hours pays half ({s}{half}). It's paid per passenger, children included, but anyone who travelled free isn't covered.</P>

      <H2 id="delays">When does a delay count?</H2>
      <P>You're owed compensation if you reached your final destination 3 hours or more late. The European Court set this rule in Sturgeon (C-402/07 and C-432/07), which said long delays should be treated like cancellations. How the delay is measured matters:</P>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
        <li><strong>Arrival time counts.</strong> A flight that leaves 3 hours late but makes up time in the air won't qualify.</li>
        <li><strong>Doors open.</strong> You've arrived when at least one aircraft door opens, which is later than touchdown (Germanwings v Henning, C-452/13). Time spent waiting on the stand can tip you over 3 hours.</li>
        <li><strong>Final destination.</strong> On a single booking with a connection, the delay is measured at the end of the journey (Folkerts, C-11/11). See <Link href="/flight-delay-compensation/missed-connection/" className="text-sky-700 underline">missed connections</Link>.</li>
      </ul>

      <H2 id="cancellations">Cancellations and how much notice you got</H2>
      <P>With a cancellation, what you're owed depends on when you were told and which replacement flight you were offered.</P>
      <Table
        label="Cancellation notice rules"
        head={["When you were told", "Compensation owed unless the new flight..."]}
        rows={[
          ["14 days or more before departure", "No compensation, whatever the new flight"],
          ["7 to 13 days before", "Leaves no more than 2 hours earlier and arrives less than 4 hours later than planned"],
          ["Less than 7 days before", "Leaves no more than 1 hour earlier and arrives less than 2 hours later than planned"],
        ]}
      />
      <P>However much notice you got, you can choose a full refund or a replacement flight. The airline can't fob you off with a voucher.</P>

      <H2 id="care">Meals, hotels and refunds while you wait</H2>
      <P>You're entitled to these even when the cause was outside the airline's control, a storm for instance. Care is a separate right from compensation.</P>
      <Table
        label="Right to care thresholds"
        head={["Flight distance", "Care starts after a delay of"]}
        rows={[["Up to 1,500 km", "2 hours"], ["1,500 to 3,500 km", "3 hours"], ["Over 3,500 km", "4 hours"]]}
      />
      <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
        <li><strong>Food and drink</strong> in proportion to the wait, usually as vouchers.</li>
        <li><strong>Two phone calls or emails.</strong></li>
        <li><strong>A hotel and transport to it</strong> if you're stuck overnight.</li>
        <li><strong>A refund</strong> if the delay reaches 5 hours and you decide not to fly, plus a flight back to where you started if you're partway through the journey.</li>
      </ul>
      <P>If the airline gives you nothing, buy what's reasonable, keep the receipts and claim it back. Airlines will cover a sensible meal and a reasonable hotel. They won't cover the priciest restaurant in the terminal.</P>

      <H2 id="exceptions">When the airline doesn't have to pay</H2>
      <P>The airline can refuse compensation (but not care) if the delay or cancellation was caused by extraordinary circumstances it couldn't have avoided with all reasonable measures. That covers less than a lot of rejection letters suggest. Here's how the usual causes are treated:</P>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {REASONS.map((x) => (
          <li key={x.slug}>
            <Link href={`/flight-delay-compensation/${x.slug}/`} className="block rounded-lg border border-slate-200 bg-white p-3 hover:border-sky-600">
              <span className="font-medium text-slate-900">{x.nav}</span>
              <span className="mt-1 block text-sm text-slate-600">{x.short}</span>
            </Link>
          </li>
        ))}
      </ul>

      <H2 id="claim">How to claim {regime} compensation for free</H2>
      <P>You don't need a claims company. Doing it yourself is free and you keep the whole amount. Use our <Link href="/claim-letter" className="text-sky-700 underline">free claim letter</Link> to get the wording right.</P>
      <Table label={`How to escalate a ${regime} claim`} head={["Step", "What to do"]} rows={ESCALATE[regime]} />
      <P>An agency mostly earns its fee when you'd rather not handle the paperwork, or when the airline digs its heels in. They usually keep 25 to 35% including VAT, and up to 50% if it goes to court.</P>

      <H2 id="limits">How long you have to claim</H2>
      <P>{LIMITS[regime]}</P>

      <p className="mt-10 text-sm text-slate-500">
        Not sure which scheme applies? Read <Link href={`/${other.toLowerCase()}`} className="underline">{other}</Link> or <Link href="/uk261-vs-eu261" className="underline">UK261 vs EU261</Link>. General information, not legal advice. Sources: Regulation (EC) 261/2004 Articles 4 to 9, the <a href={RULES.UK261.source} className="underline" rel="nofollow">CAA</a> and the case law named above.
      </p>
    </>
  );
}
