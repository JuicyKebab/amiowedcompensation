import Link from "next/link";
import Faq from "@/components/Faq";
import RegimeGuide from "@/components/RegimeGuide";
import Byline from "@/components/Byline";
import JsonLd from "@/components/JsonLd";
import { RULES, VERIFIED } from "@/lib/rules";
import { absoluteUrl } from "@/lib/site";
import { hreflang } from "@/lib/i18n";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

const r = RULES.EU261;
export const metadata = {
  title: `EU261 compensation: amounts, rules and how to claim`,
  description: `EU261 gives ${r.symbol}${r.bands.short}–${r.symbol}${r.bands.long} for delayed or cancelled flights from the EU. Who qualifies, how much, and how to claim for free.`,
  alternates: { canonical: "/eu261/", languages: hreflang("pillar") },
};

const faqs = [
  { q: "What is EU261?", a: "EU Regulation 261/2004 is the law that hands air passengers a fixed cash payment when a flight departing the EU (or arriving in the EU on an EU airline) is delayed 3+ hours at arrival, cancelled with under 14 days' notice, or overbooked, and the cause was within the airline's control." },
  { q: "How much is EU261 compensation?", a: `It's ${r.symbol}${r.bands.short} up to 1,500 km, ${r.symbol}${r.bands.medium} from 1,500–3,500 km, and ${r.symbol}${r.bands.long} beyond 3,500 km. A 3–4 hour delay on the longest band can be halved. Verified ${VERIFIED}.` },
  { q: "When is EU261 compensation not due?", a: "When an extraordinary circumstance outside the airline's control is to blame (extreme weather, ATC strikes, security), or when a cancellation was notified 14+ days ahead." },
  { q: "How do I claim EU261 compensation?", a: "Write to the airline and cite Regulation 261/2004. If it refuses, escalate to the national enforcement body in the relevant EU country. Doing it yourself is free; a claim agency will handle it for a success fee." },
  { q: "Is there a deadline to claim EU261 compensation?", a: "Right now the deadline follows national law, often two to six years depending on the country. Under the 2026 reform approved on 7 July 2026, that drops to 9 months from your flight's departure once the new rules take effect (expected from 2027). The compensation amounts do not change." },
];

export default function EU261() {
  const trail = [{ name: "Home", path: "/" }, { name: "EU261", path: "/eu261/" }];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">EU261 flight compensation, explained</h1>
      <Byline className="mt-3" updated="2026-12-26" />
      <p className="mt-4 text-lg text-slate-700">
        If your flight left the EU and landed 3+ hours late, or was cancelled on under 14 days&rsquo; notice, EU261 puts
        you in line for {r.symbol}{r.bands.short}–{r.symbol}{r.bands.long}, set by distance, unless the cause was
        outside the airline&rsquo;s control. (As of {VERIFIED}.)
      </p>
      <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <h2 className="text-lg font-semibold text-sky-900">2026 reform: a shorter claim window is coming</h2>
        <p className="mt-2 text-slate-700">
          On 7 July 2026 the European Parliament approved a reform of these rules. Once it&rsquo;s in force, you&rsquo;ll
          have 9 months from your flight&rsquo;s departure to file a claim. It is not live yet (expected from 2027), so
          for now the existing national time limits still apply, often two to six years depending on the country. The
          compensation amounts (up to {r.symbol}{r.bands.long}) do not change.
        </p>
      </div>
      <RegimeGuide regime="EU261" />
      <h2 className="mt-12 text-2xl font-semibold text-slate-900">Quick answers on EU261</h2>
      <Faq faqs={faqs} />
      <p className="mt-6 text-sm text-slate-500">
        Compare with <Link href="/uk261" className="underline">UK261</Link> or see the <Link href="/uk261-vs-eu261" className="underline">UK261 vs EU261 differences</Link>. Source: <a className="underline" href={r.source} rel="nofollow">EU Reg 261/2004</a>.
      </p>
      <JsonLd data={articleJsonLd({ url: absoluteUrl("/eu261/"), headline: "EU261 flight compensation, explained", description: metadata.description, modified: "2026-12-26" })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(faqs)} />
    </div>
  );
}
