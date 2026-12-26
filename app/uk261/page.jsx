import Link from "next/link";
import Faq from "@/components/Faq";
import RegimeGuide from "@/components/RegimeGuide";
import Byline from "@/components/Byline";
import JsonLd from "@/components/JsonLd";
import { RULES, VERIFIED } from "@/lib/rules";
import { absoluteUrl } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";

const r = RULES.UK261;
export const metadata = {
  title: `UK261 compensation: amounts, rules and how to claim`,
  description: `UK261 gives ${r.symbol}${r.bands.short}–${r.symbol}${r.bands.long} for delayed or cancelled flights from the UK. Who qualifies, how much, and how to claim for free.`,
  alternates: { canonical: "/uk261/" },
};

const faqs = [
  { q: "What is UK261?", a: "UK261 is Britain's retained version of EU Regulation 261/2004, kept on after Brexit. It pays passengers a fixed cash sum when a flight departing the UK (or arriving in the UK on a UK/EU airline) is delayed 3+ hours, cancelled with under 14 days' notice, or overbooked, and the cause was within the airline's control." },
  { q: `How much is UK261 compensation?`, a: `It's ${r.symbol}${r.bands.short} up to 1,500 km, ${r.symbol}${r.bands.medium} from 1,500–3,500 km, and ${r.symbol}${r.bands.long} beyond 3,500 km. A 3–4 hour delay on the longest band can be halved. Verified ${VERIFIED}.` },
  { q: "When do I not get UK261 compensation?", a: "When an extraordinary circumstance outside the airline's control caused it (extreme weather, air traffic control strikes, security risks), or when a cancellation was notified 14+ days ahead." },
  { q: "How do I claim UK261 compensation?", a: "Write to the airline and cite UK261 with your flight details. If it refuses, escalate to the Civil Aviation Authority (CAA) or an alternative dispute resolution body. Claiming yourself is free; agencies will do it for a success fee." },
];

export default function UK261() {
  const trail = [{ name: "Home", path: "/" }, { name: "UK261", path: "/uk261/" }];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">UK261 flight compensation, explained</h1>
      <Byline className="mt-3" updated="2026-12-26" />
      <p className="mt-4 text-lg text-slate-700">
        If your flight left the UK and was delayed 3+ hours or cancelled on under 14 days&rsquo; notice, UK261 puts you
        in line for {r.symbol}{r.bands.short}–{r.symbol}{r.bands.long}, set by distance, unless the cause was outside
        the airline&rsquo;s control. (As of {VERIFIED}.)
      </p>
      <RegimeGuide regime="UK261" />
      <h2 className="mt-12 text-2xl font-semibold text-slate-900">Common questions about UK261</h2>
      <Faq faqs={faqs} />
      <p className="mt-6 text-sm text-slate-500">
        Compare with <Link href="/eu261" className="underline">EU261</Link> or see <Link href="/uk261-vs-eu261" className="underline">how UK261 and EU261 differ</Link>. Source: <a className="underline" href={r.source} rel="nofollow">CAA</a>.
      </p>
      <JsonLd data={articleJsonLd({ url: absoluteUrl("/uk261/"), headline: "UK261 flight compensation, explained", description: metadata.description, modified: "2026-12-26" })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(faqs)} />
    </div>
  );
}
