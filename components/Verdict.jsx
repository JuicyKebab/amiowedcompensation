import { AFFILIATE } from "@/lib/site";
import { VERIFIED } from "@/lib/rules";
import KeepWidget from "@/components/KeepWidget";

// Build a /claim-letter link pre-filled from the real computed verdict + the route
// context the calculator collected. Static-export-safe: just URL query params that the
// claim-letter page reads client-side. Falls back to the blank template if context missing.
function claimLetterHref(result, context) {
  const p = new URLSearchParams();
  const ctx = context || {};
  if (ctx.from) p.set("from", ctx.from);
  if (ctx.to) p.set("to", ctx.to);
  if (ctx.date) p.set("date", ctx.date);
  if (result.trigger === "cancellation") {
    if (ctx.notice != null && ctx.notice !== "") p.set("notice", String(ctx.notice));
  } else if (ctx.delay != null && ctx.delay !== "") {
    p.set("delay", String(ctx.delay));
  }
  if (result.amount != null) p.set("amount", String(result.amount));
  if (result.regime) p.set("regime", result.regime);
  const qs = p.toString();
  return qs ? `/claim-letter/?${qs}` : "/claim-letter/";
}

const REASONS = {
  route_not_covered: "This route isn't covered by UK261 or EU261 (it didn't depart the UK/EU, and wasn't a UK/EU airline arriving into the UK/EU).",
  delay_under_3h: "Arrival delays under 3 hours don't qualify for compensation (you may still be owed care, like meals or a hotel).",
  notice_14d_or_more: "Cancellations with 14+ days' notice don't qualify for compensation.",
  insufficient_input: "Enter the delay length (or mark it cancelled) to get a verdict.",
};

// Presentational; rendered inside client components. Always shows the free DIY route first.
export default function Verdict({ result, context }) {
  if (!result) return null;
  const { eligible } = result;

  if (eligible === true) {
    return (
      <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">You may be owed</p>
        <p className="mt-1 text-4xl font-bold text-emerald-800 tabular-nums">
          {result.symbol}{result.amount}
        </p>
        <p className="mt-1 text-sm text-emerald-900">
          under {result.label}{result.reduced ? " (reduced 50% — 3–4h delay on the longest band)" : ""}.{" "}
          <span className="text-emerald-700">Amounts verified {VERIFIED}.</span>
        </p>
        <p className="mt-3 text-sm text-slate-700">
          That figure holds if the {result.trigger === "cancellation" ? "cancellation" : "delay"} was within the
          airline&rsquo;s control. Nothing is due for <strong>extraordinary circumstances</strong> (extreme weather, ATC
          strikes, security). And this is separate from any refund — you can be owed both.
        </p>
        <KeepWidget symbol={result.symbol} amount={result.amount} />
        <Routes claimHref={claimLetterHref(result, context)} />
      </div>
    );
  }

  if (eligible === false) {
    return (
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Likely not eligible</p>
        <p className="mt-2 text-slate-800">{REASONS[result.reasonCode] || "Not eligible on the information given."}</p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-slate-700">{REASONS[result.reasonCode] || "Enter a bit more detail for a verdict."}</p>
    </div>
  );
}

function Routes({ claimHref = "/claim-letter/" }) {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="font-semibold text-slate-900">Claim it yourself — free</p>
        <p className="mt-1 text-sm text-slate-600">
          Write to the airline, cite UK261/EU261 and give your flight details. If it refuses, take it to the CAA (UK) or
          the national enforcement body (EU). You keep every penny of the payout.
        </p>
        <a href={claimHref} className="mt-2 inline-block text-sm font-medium text-sky-700 hover:underline">
          Use our free claim letter, pre-filled →
        </a>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="font-semibold text-slate-900">Let an agency handle it</p>
        <p className="mt-1 text-sm text-slate-600">{AFFILIATE.feeNote}</p>
        <a
          href={AFFILIATE.airhelp || AFFILIATE.compensair}
          rel="sponsored nofollow"
          target="_blank"
          className="mt-2 inline-block rounded-md bg-sky-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-800"
        >
          Start a claim with an agency
        </a>
      </div>
      <p className="sm:col-span-2 text-xs text-slate-400">{AFFILIATE.disclosure}</p>
    </div>
  );
}
