import data from "@/data/airport-delays-2026.json";
import { AIRLINES, pageSlug } from "@/data/airlines";

// Short names people search with ("Gatwick delays", not "London Gatwick").
const DISPLAY = {
  "belfast-city": "Belfast City", "belfast-international": "Belfast International",
  "east-midlands-international": "East Midlands", liverpool: "Liverpool", "london-city": "London City",
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const YEAR = data.year;
// Part-year (year-to-date) runs: "between January and October 2026"; full years: "in 2025".
export const PERIOD = data.period ?? String(data.year);
export const COVERAGE = `${data.from ?? `${data.year}-01`}/${data.to ?? `${data.year}-12`}`;
const [m1, m2] = data.partYear ? data.period.replace(` ${data.year}`, "").split(" to ") : [];
export const IN_PERIOD = data.partYear ? `between ${m1} and ${m2} ${data.year}` : `in ${data.year}`;
export const IN_PERIOD_CAP = IN_PERIOD[0].toUpperCase() + IN_PERIOD.slice(1);
export const MIN_ARRIVALS = data.partYear ? Math.round((10000 * (+data.to.slice(5) - +data.from.slice(5) + 1)) / 12) : 10000;
// Change against the same months a year earlier (only present when that year's data exists).
export function trend(a) {
  if (!a.prev) return null;
  const now = combined(a.arrivals), was = +(a.prev.pctLate3h + a.prev.pctCancelled).toFixed(2);
  return { now, was, year: a.prev.year, up: now > was, pct: Math.round((100 * (now - was)) / was) };
}
export const combined = (r) => +(r.pctLate3h + r.pctCancelled).toFixed(2);
export const oneIn = (pct) => Math.max(1, Math.round(100 / pct));
export const monthName = (yyyymm) => MONTHS[+yyyymm.slice(4, 6) - 1];

export function allAirports() {
  return data.airports
    .map((a) => ({ ...a, display: DISPLAY[a.slug] ?? a.name }))
    .sort((a, b) => b.arrivals.flights - a.arrivals.flights);
}

export function findAirport(slug) {
  return allAirports().find((a) => a.slug === slug) ?? null;
}

// Link to our airline delay page when we have one. CAA brands can be shorter than our names ("TUI" vs "TUI Airways").
export function airlineDelayPath(name) {
  const n = name.toLowerCase();
  const a = AIRLINES.find((x) => { const m = x.name.toLowerCase(); return m === n || m.startsWith(`${n} `); });
  return a ? `/${pageSlug(a, "delay")}/` : null;
}

// Reverse of airlineDelayPath: the UK airports where this airline is one of the larger carriers, busiest first.
export function airportsForAirline(airline) {
  const path = `/${pageSlug(airline, "delay")}/`;
  return allAirports()
    .flatMap((a) => {
      const row = a.airlines.find((r) => airlineDelayPath(r.name) === path);
      return row ? [{ airport: a, row }] : [];
    })
    .sort((x, y) => y.row.flights - x.row.flights);
}
