"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { assess } from "@/lib/engine";
import { haversineKm } from "@/lib/distance";
import { AIRPORTS } from "@/data/airports";
import { AIRLINES } from "@/data/airlines";
import Verdict from "@/components/Verdict";
import { field } from "@/components/ui";

function carrierRegionFromFlight(flight) {
  const code = (flight || "").toUpperCase().slice(0, 2);
  const a = AIRLINES.find((x) => x.iata === code);
  return a ? a.region : null; // unknown airline: no assumption about carrier region
}

export default function FlightCheck() {
  const [flight, setFlight] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [result, setResult] = useState(null);
  const [ctx, setCtx] = useState(null);
  const [dateRange, setDateRange] = useState({ min: undefined, max: undefined });

  // Computed client-side only, after mount, to avoid a hydration mismatch.
  useEffect(() => {
    const today = new Date();
    const min = new Date(today);
    min.setMonth(min.getMonth() - 6);
    const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    setDateRange({ min: iso(min), max: iso(today) });
  }, []);

  async function check(e) {
    e.preventDefault();
    setLoading(true); setMsg(null); setResult(null); setCtx(null);
    try {
      const res = await fetch(`/api/flight-status?flight=${encodeURIComponent(flight)}&date=${encodeURIComponent(date)}`);
      const data = await res.json();
      if (!data.found) {
        setMsg("We couldn't fetch that flight (older than ~6 months, or not found). Use the calculator below with your route and delay.");
        return;
      }
      const dep = AIRPORTS[data.departureIata], arr = AIRPORTS[data.arrivalIata];
      if (!dep || !arr) {
        const d = data.delayMinutes != null ? `${Math.round(data.delayMinutes / 60 * 10) / 10}h` : "unknown";
        setMsg(`Found ${data.flight}: status ${data.status || "?"}, delay ${d}. We don't have both airports on file for an automatic verdict — use the calculator below.`);
        return;
      }
      const delayHours = data.delayMinutes != null ? data.delayMinutes / 60 : null;
      const carrierRegion = carrierRegionFromFlight(data.flight);
      if (!carrierRegion) {
        // Unknown airline: do not guess a carrier region or show an amount.
        setResult({ eligible: "unknown", reasonCode: "airline_unknown" });
        return;
      }
      setResult(assess({
        departureRegion: dep.region,
        arrivalRegion: arr.region,
        carrierRegion,
        distanceKm: haversineKm(dep, arr),
        cancelled: data.cancelled,
        delayHours,
      }));
      setCtx({
        from: data.departureIata,
        to: data.arrivalIata,
        date,
        delay: delayHours != null ? Math.round(delayHours * 10) / 10 : "",
      });
    } catch {
      setMsg("Live lookup is unavailable right now. Use the calculator below.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={check} aria-busy={loading} className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Flight number</span>
          <input
            value={flight}
            onChange={(e) => setFlight(e.target.value)}
            placeholder="e.g. BA432"
            required
            pattern="[A-Za-z0-9]{2}\s?\d{1,4}[A-Za-z]?"
            title="Airline code followed by the flight number, for example BA432"
            aria-describedby={msg ? "flight-hint flight-error" : "flight-hint"}
            className={field}
          />
          <span id="flight-hint" className="mt-1 block text-sm text-slate-600">Airline code plus number, for example BA432.</span>
        </label>
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Date</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={dateRange.min} max={dateRange.max} required className={field} />
        </label>
        <button disabled={loading} aria-busy={loading} className="rounded-md bg-brand px-4 py-2.5 font-medium text-white hover:bg-sky-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
          {loading ? "Checking…" : "Check flight"}
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-600">
        See how we handle data: <Link href="/privacy" className="inline-flex min-h-11 items-center px-2 font-medium text-brand underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Privacy</Link>
      </p>
      {msg && (
        <p id="flight-error" role="alert" className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
          {msg} <Link href="/#calculator" className="inline-flex min-h-11 items-center px-2 font-medium underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Go to calculator</Link>
        </p>
      )}
      <Verdict result={result} context={ctx} />
    </form>
  );
}
