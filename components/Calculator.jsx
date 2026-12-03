"use client";
import { useState } from "react";
import { assess } from "@/lib/engine";
import { haversineKm } from "@/lib/distance";
import { AIRPORTS, AIRPORT_LIST } from "@/data/airports";
import { AIRLINES } from "@/data/airlines";
import Combobox from "@/components/Combobox";
import Verdict from "@/components/Verdict";
import { field } from "@/components/ui";

const AIRPORT_OPTIONS = AIRPORT_LIST.map((p) => ({
  value: p.iata,
  label: `${p.city} (${p.iata})`,
  detail: p.name,
  keywords: `${p.name} ${p.city}`,
}));
const AIRLINE_OPTIONS = AIRLINES.map((a) => ({
  value: a.slug,
  label: a.name,
  detail: a.iata,
  keywords: a.iata,
}));
const REGION_LABEL = { UK: "the UK", EU: "the EU", OTHER: "outside the UK and EU" };

export default function Calculator() {
  const [airline, setAirline] = useState("");
  const [dep, setDep] = useState("");
  const [arr, setArr] = useState("");
  const [carrier, setCarrier] = useState("");
  const [mode, setMode] = useState("delay");
  const [delay, setDelay] = useState("");
  const [notice, setNotice] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const airlineRegion = AIRLINES.find((a) => a.slug === airline)?.region || "";
  const carrierRegion = airlineRegion || carrier;

  function compute(e) {
    e.preventDefault();
    setError(null);
    if (!dep || !arr) { setResult(null); setError("Choose where you flew from and to."); return; }
    if (dep === arr) { setResult(null); setError("Pick two different airports."); return; }
    if (!carrierRegion) { setResult(null); setError("Choose your airline, or pick where it is from. If you are unsure, pick the closest option in the hint."); return; }
    if (mode === "cancellation" && (notice.trim() === "" || Number.isNaN(Number(notice)) || Number(notice) < 0)) {
      setResult(null);
      setError("Enter how many days before departure you were told (0 if on the day).");
      return;
    }
    if (mode === "delay" && (delay.trim() === "" || Number.isNaN(Number(delay)) || Number(delay) < 0)) {
      setResult(null);
      setError("Enter the delay in hours (0 or more). An empty delay cannot be checked.");
      return;
    }
    const a = AIRPORTS[dep], b = AIRPORTS[arr];
    if (!a || !b || dep === arr) { setResult({ eligible: "unknown", reasonCode: "insufficient_input" }); return; }
    const distanceKm = haversineKm(a, b);
    const input = { departureRegion: a.region, arrivalRegion: b.region, carrierRegion, distanceKm };
    if (mode === "cancellation") { input.cancelled = true; input.noticeDays = Number(notice) || 0; }
    else input.delayHours = Number(delay) || 0;
    setResult(assess(input));
  }

  return (
    <form onSubmit={compute} onChange={() => setResult(null)} noValidate className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Combobox label="From" placeholder="City, airport or code, for example LHR" options={AIRPORT_OPTIONS} value={dep} onSelect={(v) => { setDep(v); setResult(null); }} />
        <Combobox label="To" placeholder="City, airport or code, for example BCN" options={AIRPORT_OPTIONS} value={arr} onSelect={(v) => { setArr(v); setResult(null); }} />
        <label className="block text-sm">
          <span className="font-medium text-slate-700">What happened</span>
          <select value={mode} onChange={(e) => setMode(e.target.value)} className={field}>
            <option value="delay">Delayed on arrival</option>
            <option value="cancellation">Cancelled</option>
          </select>
        </label>
        {mode === "delay" ? (
          <label className="block text-sm">
            <span className="font-medium text-slate-700">How late did you arrive (hours)?</span>
            <input type="number" min="0" step="0.5" value={delay} onChange={(e) => setDelay(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={error ? "delay-error delay-hint" : "delay-hint"} placeholder="For example 3.5" className={field} />
            <span id="delay-hint" className="mt-1 block text-sm text-slate-600">Count from the scheduled arrival time to when the aircraft doors opened. 3 hours or more is the usual threshold.</span>
          </label>
        ) : (
          <label className="block text-sm">
            <span className="font-medium text-slate-700">How many days before departure were you told?</span>
            <input type="number" min="0" value={notice} onChange={(e) => setNotice(e.target.value)} aria-describedby="notice-hint" placeholder="For example 5" className={field} />
            <span id="notice-hint" className="mt-1 block text-sm text-slate-600">Enter 0 if you were told on the day. Under 14 days can qualify.</span>
          </label>
        )}
        <Combobox className="sm:col-span-2" label="Your airline (optional)" placeholder="Type an airline name or code, for example Ryanair" options={AIRLINE_OPTIONS} value={airline} onSelect={(v) => { setAirline(v); setResult(null); }} emptyText="Airline not listed. Use the option below instead." hint="Look at the airline name on your ticket. We only use it to tell where the airline is registered." />
        {airlineRegion ? (
          <p className="text-sm text-slate-700 sm:col-span-2" data-testid="derived-region">This airline is registered in {REGION_LABEL[airlineRegion]}.</p>
        ) : (
          <label className="block text-sm sm:col-span-2">
            <span className="font-medium text-slate-700">Other or not listed: where is your airline from?</span>
            <select value={carrier} onChange={(e) => setCarrier(e.target.value)} className={field}>
              <option value="">Choose one</option>
              <option value="UK">A UK airline (for example British Airways, easyJet UK)</option>
              <option value="EU">An EU airline (for example Ryanair, Lufthansa)</option>
              <option value="OTHER">An airline from outside the UK and EU</option>
            </select>
            <span className="mt-1 block text-sm text-slate-600">This only changes the answer for flights into the UK or EU from elsewhere.</span>
          </label>
        )}
      </div>
      <button className="mt-4 w-full rounded-md bg-brand px-4 py-2.5 font-medium text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
        Check compensation
      </button>
      {error && <p id="delay-error" role="alert" className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-900">{error}</p>}
      <Verdict result={result} context={{ from: dep, to: arr, delay, notice }} />
    </form>
  );
}
