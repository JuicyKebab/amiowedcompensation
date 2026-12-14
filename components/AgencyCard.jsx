import AgencyButtons from "@/components/AgencyButtons";
import { AFFILIATE } from "@/lib/site";

// "Rather not do it yourself" card for guide pages. The free route stays on the
// page above it; this is the paid alternative, with the disclosure under it.
export default function AgencyCard({ className = "mt-8" }) {
  return (
    <section className={`${className} rounded-xl border border-slate-200 bg-white p-5`}>
      <h2 className="text-lg font-semibold text-slate-900">Rather not do it yourself?</h2>
      <p className="mt-1 text-sm text-slate-600">
        You can take every step above yourself and keep the full payout. If you would rather hand the case over, a
        claim agency takes it from here. {AFFILIATE.feeNote}
      </p>
      <AgencyButtons />
      <p className="mt-3 text-xs text-slate-600">{AFFILIATE.disclosure}</p>
    </section>
  );
}
