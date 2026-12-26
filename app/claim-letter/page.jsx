import Link from "next/link";
import { hreflang } from "@/lib/i18n";
import PrintButton from "@/components/PrintButton";
import ClaimLetterTemplate from "@/components/ClaimLetterTemplate";
import { SITE } from "@/lib/site";
import AgencyCard from "@/components/AgencyCard";

export const metadata = {
  title: "Free flight compensation claim letter template (UK261 / EU261)",
  description:
    "A free, ready-to-use claim letter for a delayed or cancelled flight under UK261 or EU261. Fill in the blanks, print or save as PDF, and send it to the airline yourself: keep 100% of the payout.",
  alternates: { canonical: "/claim-letter/", languages: hreflang("letter") },
};

export default function ClaimLetter() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Free flight-compensation claim letter
      </h1>
      <p className="mt-4 text-lg text-slate-700">
        Claiming direct is free, and every penny of the payout stays yours. Copy the template below, fill in the{" "}
        <span className="rounded bg-amber-100 px-1">[highlighted]</span> parts, and send it to the airline&rsquo;s
        customer-relations address: no agency, no fee. If you came here from the calculator, your route, dates and
        amount are already dropped in below.
      </p>

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <PrintButton />
        <Link href="/#check" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-sky-600">
          Check what you&rsquo;re owed first
        </Link>
      </div>

      <ClaimLetterTemplate />

      <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 print:hidden">
        <p className="font-semibold text-slate-900">How to use it</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Check the amount for your flight on the <Link href="/#check" className="text-sky-700 hover:underline">home page</Link> (distance band + delay decide it).</li>
          <li>Fill in every <span className="rounded bg-amber-100 px-1">[highlighted]</span> field.</li>
          <li>Send it to the airline&rsquo;s customer-relations or claims email; keep proof of sending.</li>
          <li>No reply, or a refusal you disagree with? Here&rsquo;s <Link href="/flight-compensation-airline-rejected" className="text-sky-700 hover:underline">what to do when the airline rejects your claim</Link>: independent ADR, CAA PACT, then small claims.</li>
        </ol>
        <p className="mt-3">
          Rather not do the paperwork? An agency can file it for a success fee. See your options on the{" "}
          <Link href="/flight-delay-compensation" className="text-sky-700 hover:underline">flight delay compensation pages by airline</Link>.
        </p>
      </div>

      <AgencyCard className="mt-6" />

      <p className="mt-6 text-xs text-slate-600">
        {SITE.name} provides general information on air passenger rights, not legal advice. Compensation is never
        guaranteed.
      </p>
    </div>
  );
}
