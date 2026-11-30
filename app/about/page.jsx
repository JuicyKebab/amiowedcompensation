import { SITE, AFFILIATE } from "@/lib/site";

export const metadata = {
  title: "About & affiliate disclosure",
  description: "Who we are, how we make money, and why we show the free do-it-yourself claim route first.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">About {SITE.name}</h1>
      <p className="mt-4 text-lg text-slate-700">
        {SITE.name} is an independent flight-compensation checker. We&rsquo;re not a claim agency and we don&rsquo;t
        process claims. What we do is tell you whether a delayed or cancelled flight likely qualifies under UK261 or
        EU261, what it&rsquo;s worth, and the two ways to go after it.
      </p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">What {SITE.name} is</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
        <li>An independent checker built around the UK261 and EU261 rules — not an agency.</li>
        <li>It works out the amount straight from the regulation&rsquo;s distance bands and delay thresholds.</li>
        <li>It puts the free claim route ahead of any paid agency.</li>
        <li>Every figure carries its source and the date it was last verified, listed on the methodology page.</li>
      </ul>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">How we make money</h2>
      <p className="mt-2 text-slate-700">{AFFILIATE.disclosure} {AFFILIATE.feeNote}</p>
      <p className="mt-2 text-slate-700">
        That&rsquo;s the reason every verdict leads with the <strong>free do-it-yourself route</strong>: write to the
        airline, cite the regulation, and escalate to the regulator if you&rsquo;re refused. An agency is an optional
        convenience, worth paying for mainly when you&rsquo;d rather hand off the paperwork.
      </p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Not legal advice</h2>
      <p className="mt-2 text-slate-700">
        We give general information on air passenger rights, not legal advice. Compensation is never guaranteed, the
        airline&rsquo;s stated cause matters, and the rules can change. If a claim gets disputed, the regulator or a
        solicitor is your next stop.
      </p>
    </div>
  );
}
