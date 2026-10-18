import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { VERIFIED } from "@/lib/rules";
import { SITE, absoluteUrl } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";

export const metadata = {
  title: "AirHelp alternatives: flight compensation checkers compared",
  description:
    "How AmIOwed compares to AirHelp, Flightright and other flight-compensation services. Check for free first, then claim yourself or let an agency handle it.",
  alternates: { canonical: "/alternatives/" },
};

export default function Alternatives() {
  const trail = [{ name: "Home", path: "/" }, { name: "Alternatives", path: "/alternatives/" }];
  const rows = [
    ["AmIOwed", "Free eligibility checker", "Free to check", "You want to know if you qualify before deciding how to claim."],
    ["AirHelp", "Claim agency", "Success fee if you win", "You want an agency to handle the whole claim for you."],
    ["Flightright", "Claim agency", "Success fee if you win", "You want a lawyer-backed agency, common in Germany."],
    ["AirAdvisor", "Claim agency", "Success fee if you win", "You want an agency that also handles non-EU routes."],
    ["Claim it yourself", "Direct to the airline", "Free", "Your case is clear and you are happy to write to the airline."],
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Flight compensation checkers, compared</h1>
      <p className="mt-4 text-lg text-slate-700">
        If a flight is delayed or cancelled, you have two decisions: do you qualify, and how do you want to claim.
        {" "}{SITE.name} answers the first for free, then shows you both routes. Agencies like AirHelp answer the
        second by doing the whole claim for a success fee. Here is how the options line up. (As of {VERIFIED}.)
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-slate-600">
              <th className="p-2.5">Service</th><th className="p-2.5">Type</th><th className="p-2.5">Cost</th><th className="p-2.5">Best when</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row, i) => (
              <tr key={i}>
                <td className="p-2.5 font-medium text-slate-800 whitespace-nowrap">{row[0]}</td>
                <td className="p-2.5 text-slate-700">{row[1]}</td>
                <td className="p-2.5 text-slate-700">{row[2]}</td>
                <td className="p-2.5 text-slate-700">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-slate-700">
        {SITE.name} is not a claim agency and does not take a cut of your payout. We check your exact flight against
        UK261 and EU261 for free, show the free do-it-yourself route, and point you to an agency if you would rather
        hand it over. Claiming direct is always free; an agency charges only if your claim succeeds.
      </p>
      <p className="mt-4 text-sm text-slate-500">
        Start with a <Link href="/" className="underline">free flight check</Link>, or see{" "}
        <Link href="/methodology" className="underline">how we work it out</Link>.
      </p>
      <JsonLd data={articleJsonLd({ url: absoluteUrl("/alternatives/"), headline: "Flight compensation checkers, compared", description: metadata.description, modified: VERIFIED })} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </div>
  );
}
