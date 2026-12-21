import data from "@/data/airport-delays-2025.json";
import { AIRLINES, pageSlug } from "@/data/airlines";

// Short names people search with ("Gatwick delays", not "London Gatwick").
const DISPLAY = {
  "belfast-city": "Belfast City", "belfast-international": "Belfast International",
  "east-midlands-international": "East Midlands", liverpool: "Liverpool", "london-city": "London City",
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const YEAR = data.year;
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
