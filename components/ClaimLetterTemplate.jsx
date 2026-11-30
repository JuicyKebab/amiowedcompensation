"use client";
import { useEffect, useState } from "react";
import { RULES } from "@/lib/rules";
import { AIRPORTS } from "@/data/airports";

// Static-export-safe prefill: the page is a static HTML file; on mount we read the
// query string from window.location and fill the letter fields. With no params it
// renders exactly the blank bracketed template (SSR output), so the plain template
// still works. Values come from the calculator's REAL verdict (see Verdict.jsx).

function airportLabel(iata) {
  if (!iata) return null;
  const a = AIRPORTS[iata];
  return a ? `${a.name} (${iata})` : iata;
}

// A filled value renders as plain text; a missing value keeps the amber placeholder.
function Field({ value, placeholder }) {
  if (value == null || value === "") {
    return <span className="rounded bg-amber-100 px-1">{placeholder}</span>;
  }
  return <span className="font-medium text-slate-900">{value}</span>;
}

const uk = RULES.UK261, eu = RULES.EU261;

export default function ClaimLetterTemplate() {
  const [p, setP] = useState(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const get = (k) => {
      const v = q.get(k);
      return v != null && v !== "" ? v : null;
    };
    setP({
      from: get("from"),
      to: get("to"),
      date: get("date"),
      delay: get("delay"),
      notice: get("notice"),
      amount: get("amount"),
      regime: get("regime"),
    });
  }, []);

  const params = p || {};
  const rule = params.regime && RULES[params.regime] ? RULES[params.regime] : null;
  const symbol = rule ? rule.symbol : null;
  const amountText = rule && params.amount ? `${symbol}${params.amount}` : null;
  const regimeLabel = rule ? rule.label : `${uk.label}/${eu.label}`;

  // What-happened clause: delay -> "delayed by X hours on arrival"; notice -> cancellation.
  let disruption = null;
  if (params.delay) disruption = `delayed by ${params.delay} hours on arrival`;
  else if (params.notice != null)
    disruption = `cancelled with less than 14 days' notice (${params.notice} days' notice given)`;

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-800 print:border-0 print:p-0">
      <p>[Your name]<br />[Your address]<br />[Email] · [Phone]</p>
      <p className="mt-4"><Field value={params.date} placeholder="[Date]" /></p>
      <p className="mt-4">[Airline name] — Customer Relations<br />[Airline address or claims email]</p>

      <p className="mt-6"><strong>Re: Compensation claim under {regimeLabel}, flight [flight number], <Field value={params.date} placeholder="[date]" /></strong></p>

      <p className="mt-4">Dear Sir or Madam,</p>

      <p className="mt-4">
        I was a confirmed passenger on flight <span className="rounded bg-amber-100 px-1">[flight number]</span> from{" "}
        <Field value={airportLabel(params.from)} placeholder="[departure airport]" /> to{" "}
        <Field value={airportLabel(params.to)} placeholder="[arrival airport]" /> on{" "}
        <Field value={params.date} placeholder="[date]" />, booking reference{" "}
        <span className="rounded bg-amber-100 px-1">[booking ref]</span>.
      </p>

      <p className="mt-4">
        The flight was{" "}
        <Field
          value={disruption}
          placeholder="[delayed by X hours on arrival / cancelled with less than 14 days' notice]"
        />
        . Under Regulation (EC) 261/2004 (as retained in UK law for UK departures), I am entitled to fixed compensation of{" "}
        <Field
          value={amountText}
          placeholder={`[${uk.symbol}${uk.bands.short} / ${uk.symbol}${uk.bands.medium} / ${uk.symbol}${uk.bands.long} or ${eu.symbol}${eu.bands.short} / ${eu.symbol}${eu.bands.medium} / ${eu.symbol}${eu.bands.long}]`}
        />{" "}
        for this flight distance and delay.
      </p>

      <p className="mt-4">
        This compensation is separate from any refund or rerouting. To my knowledge the disruption was within your
        control and not caused by extraordinary circumstances. If you consider it was, please provide the specific
        reason and supporting evidence.
      </p>

      <p className="mt-4">
        Please pay <Field value={amountText} placeholder="[amount]" /> to{" "}
        <span className="rounded bg-amber-100 px-1">[bank details / preferred method]</span> within 14 days. If I do
        not receive a satisfactory response, I will escalate to{" "}
        <span className="rounded bg-amber-100 px-1">[the UK Civil Aviation Authority / the relevant national
        enforcement body]</span> and, if necessary, pursue the claim further.
      </p>

      <p className="mt-4">Yours faithfully,</p>
      <p className="mt-4">[Your name]</p>
      <p className="mt-6 text-xs text-slate-500">
        Attach: boarding passes / booking confirmation. Keep a copy of this letter and any reply.
      </p>
    </section>
  );
}
