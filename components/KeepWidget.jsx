// "What you keep" comparison. Pure arithmetic on the REAL entitlement the engine
// produced, against the TYPICAL agency success-fee range from AFFILIATE.feeNote
// in lib/site.js (25–35% incl. VAT, up to 50% in court). Neutral toward agencies: the fee is the price of them doing the work and
// carrying hard cases — this just makes the trade-off explicit. No specific agency named.
const FEE_LOW = 0.25;
const FEE_HIGH = 0.35;

export default function KeepWidget({ symbol, amount, label }) {
  if (amount == null || !Number.isFinite(amount)) return null;
  // Higher fee leaves you less; lower fee leaves you more.
  const keepLow = Math.round(amount * (1 - FEE_HIGH));
  const keepHigh = Math.round(amount * (1 - FEE_LOW));
  return (
    <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-semibold text-slate-900">
        What you keep{label ? <>: {label}</> : null}
      </p>
      <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
        <li>
          <strong>Claim it yourself:</strong>{" "}
          <span className="tabular-nums">{symbol}{amount}</span>, free. The whole amount is yours.
        </li>
        <li>
          <strong>Through a claim agency</strong> on a <em>typical</em> {FEE_LOW * 100}–{FEE_HIGH * 100}% success fee,
          you&rsquo;d walk away with roughly{" "}
          <span className="tabular-nums">{symbol}{keepLow}–{symbol}{keepHigh}</span>.
        </li>
      </ul>
      <p className="mt-2 text-xs text-slate-500">
        That {FEE_LOW * 100}–{FEE_HIGH * 100}% is the usual range agencies charge, not a quote for your claim. The fee
        buys you out of the paperwork, and it can earn its keep when an airline digs in on a disputed claim.
      </p>
    </div>
  );
}
