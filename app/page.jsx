import Link from "next/link";
import FlightCheck from "@/components/FlightCheck";
import Calculator from "@/components/Calculator";
import CalcDisclosure from "@/components/CalcDisclosure";
import { AIRLINES, pageSlug } from "@/data/airlines";
import { RULES, SHORT_BAND_KM, LONG_BAND_KM } from "@/lib/rules";
import stats from "@/data/delay-stats-2025.json";
import "./_wayfind/home.css";

export const metadata = { alternates: { canonical: "/" } };

const fmt = (n) => n.toLocaleString("en-GB");

// Same matching and maths as /uk-flight-delay-statistics-2025 (CAA 2025, scheduled arrivals).
const statFor = (name) => stats.airlines.find((r) => r.name === name);

export default function Home() {
  const uk = RULES.UK261, eu = RULES.EU261;
  const { total } = stats;
  const oneIn = Math.round(100 / (total.pctLate3h + total.pctCancelled));

  return (
    <div className="wf">
      <section id="check" className="wf-hero-sec">
        <div className="wf-wrap wf-hero">
          <div className="wf-hero-text">
            <h1>Was your flight delayed or cancelled? See what you&rsquo;re owed.</h1>
            <p className="wf-lead">
              Enter your flight number and date. If it qualifies you could be owed {uk.symbol}{uk.bands.short}&ndash;{uk.symbol}{uk.bands.long} (UK261) or {eu.symbol}{eu.bands.short}&ndash;{eu.symbol}{eu.bands.long} (EU261). No account.
            </p>
            <p className="wf-note">
              The free claim letter is always there, next to the paid agency route, so you can weigh them yourself.
            </p>
          </div>

          <div className="wf-board">
            <FlightCheck />
            <table className="wf-fares">
              <caption className="visually-hidden">Compensation by flight distance, for an arrival 3 hours or more late</caption>
              <thead>
                <tr><th scope="col">Distance</th><th scope="col">UK261</th><th scope="col">EU261</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">up to {fmt(SHORT_BAND_KM)} km</th><td>{uk.symbol}{uk.bands.short}</td><td>{eu.symbol}{eu.bands.short}</td></tr>
                <tr><th scope="row">{fmt(SHORT_BAND_KM)}&ndash;{fmt(LONG_BAND_KM)} km</th><td>{uk.symbol}{uk.bands.medium}</td><td>{eu.symbol}{eu.bands.medium}</td></tr>
                <tr><th scope="row">over {fmt(LONG_BAND_KM)} km</th><td>{uk.symbol}{uk.bands.long}</td><td>{eu.symbol}{eu.bands.long}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="calculator" className="wf-calc">
        <div className="wf-wrap">
          <CalcDisclosure>
            <p className="wf-calc-intro">Enter your route and how long you were delayed. Nothing is assumed until you fill it in.</p>
            <div className="wf-calc-body"><Calculator /></div>
          </CalcDisclosure>
        </div>
      </section>

      <section className="wf-band" aria-labelledby="wf-airlines">
        <div className="wf-wrap">
          <div className="wf-sign">
            <p className="wf-sign-fig">1 in {oneIn}</p>
            <p className="wf-sign-line">
              of {fmt(total.flights)} scheduled UK arrivals in 2025 landed 3 hours or more late, or did not fly at all.
            </p>
            <p className="wf-sign-src">
              Data: UK CAA, calendar year 2025. <Link href="/uk-flight-delay-statistics-2025">Delay statistics 2025</Link>
            </p>
          </div>

          <h2 id="wf-airlines" className="wf-board-head">Compensation by airline</h2>
          <ul className="wf-rows">
            <li className="wf-row wf-row-head" aria-hidden="true">
              <span>Airline</span><span>3h+ late</span><span>Cancelled</span><span className="wf-row-head-links">Guides</span>
            </li>
            {AIRLINES.map((a) => {
              const s = statFor(a.name);
              return (
                <li key={a.slug} className="wf-row">
                  <span className="wf-row-name">{a.name}</span>
                  {s ? (
                    <>
                      <span className="wf-row-fig"><span className="visually-hidden">3 hours or more late in 2025: </span>{s.pctLate3h.toFixed(2)}%</span>
                      <span className="wf-row-fig"><span className="visually-hidden">cancelled in 2025: </span>{s.pctCancelled.toFixed(2)}%</span>
                    </>
                  ) : (
                    <span className="wf-row-none">not in the CAA 2025 table</span>
                  )}
                  <span className="wf-row-links">
                    <Link href={`/${pageSlug(a, "delay")}/`}><span className="visually-hidden">{a.name} </span>delay compensation</Link>
                    {/* jet2-flight-cancellation-compensation redirect naar de delay-variant
                        (worker.js, GSC-cannibalisatie 27 okt) -- geen eigen link meer. */}
                    {a.slug !== "jet2" && (
                      <Link href={`/${pageSlug(a, "cancellation")}/`}><span className="visually-hidden">{a.name} </span>cancellation compensation</Link>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="wf-rules" aria-labelledby="wf-rules">
        <div className="wf-wrap">
          <h2 id="wf-rules">Know the rules</h2>
          <ol className="wf-route">
            <li><Link href="/uk261"><span className="wf-route-no">1</span>UK261 explained</Link></li>
            <li><Link href="/eu261"><span className="wf-route-no">2</span>EU261 explained</Link></li>
            <li><Link href="/uk261-vs-eu261"><span className="wf-route-no">3</span>UK261 vs EU261</Link></li>
          </ol>
        </div>
      </section>
    </div>
  );
}
