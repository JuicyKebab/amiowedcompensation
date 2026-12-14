import { AFFILIATE } from "@/lib/site";

const BTN =
  "inline-flex min-h-11 items-center rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:border-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700";

// Paid agency links. A button is only rendered when its link is configured.
export default function AgencyButtons() {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {[
        ["AirHelp", AFFILIATE.airhelp],
        ["Compensair", AFFILIATE.compensair],
      ].map(([name, href]) =>
        href ? (
          <a key={name} href={href} rel="sponsored nofollow" target="_blank" className={BTN}>
            Start a claim with {name}
          </a>
        ) : null
      )}
    </div>
  );
}
