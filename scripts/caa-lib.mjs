// Shared helpers for the UK CAA punctuality CSVs.
import fs from "fs";

export function readCsv(file) {
  const rows = [];
  for (const line of fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/)) {
    if (!line) continue;
    const o = []; let cur = "", q = false;
    for (const c of line) { if (c === '"') q = !q; else if (c === "," && !q) { o.push(cur); cur = ""; } else cur += c; }
    o.push(cur); rows.push(o);
  }
  const h = rows.shift();
  const ix = (n) => { const i = h.indexOf(n); if (i < 0) throw new Error("missing column " + n); return i; };
  const C = { ap: ix("reporting_airport"), od: ix("origin_destination"), odc: ix("origin_destination_country"), al: ix("airline_name"), ad: ix("arrival_departure"), sc: ix("scheduled_charter"), m: ix("number_flights_matched"), c: ix("number_flights_cancelled"), a: ix("flights_between_181_and_360_minutes_late_percent"), b: ix("flights_more_than_360_minutes_late_percent"), av: ix("average_delay_mins") };
  return rows.map((x) => ({ ap: x[C.ap], od: x[C.od], odc: x[C.odc], al: x[C.al], ad: x[C.ad], sc: x[C.sc], n: +x[C.m], c: +x[C.c], late3pct: +x[C.a] + +x[C.b], avg: +x[C.av] }));
}

const BRAND = [
  [/^EASYJET/, "easyJet"], [/^RYANAIR/, "Ryanair"], [/^WIZZ/, "Wizz Air"], [/^BA |^BRITISH AIRWAYS/, "British Airways"],
  [/^TUI/, "TUI"], [/^JET2/, "Jet2"], [/^LOGANAIR/, "Loganair"], [/^VIRGIN ATLANTIC/, "Virgin Atlantic"],
  [/^AER LINGUS/, "Aer Lingus"], [/^VUELING/, "Vueling"], [/^KLM/, "KLM"], [/^LUFTHANSA/, "Lufthansa"],
  [/^EMERALD AIRLINES/, "Aer Lingus Regional (Emerald)"], [/^WIDEROE/, "Wideroe"], [/^AIR FRANCE/, "Air France"],
  [/^AMERICAN AIRLINES/, "American Airlines"], [/^UNITED AIRLINES/, "United Airlines"], [/^SWISS/, "Swiss"],
  [/^EUROWINGS/, "Eurowings"], [/^NORWEGIAN/, "Norwegian"], [/^AURIGNY/, "Aurigny"], [/^ITALIA TRASPORTO|^ITALIA TRASPOTO|^ITA /, "ITA Airways"],
  [/^LUXAIR/, "Luxair"], [/^PEGASUS/, "Pegasus"], [/^AJET/, "AJet"], [/^EMIRATES/, "Emirates"], [/^QATAR/, "Qatar Airways"],
  [/^DELTA/, "Delta"], [/^TURK HAVA|^TURKISH/, "Turkish Airlines"], [/^SAS |^SCANDINAVIAN/, "SAS"], [/^IBERIA/, "Iberia"],
  [/^EASTERN AIRWAYS/, "Eastern Airways"], [/^BLUE ISLANDS/, "Blue Islands"], [/^TAP /, "TAP Air Portugal"],
];
const ROUTE_FIX = {
  "Tenerife (Surreina Sofia)": "Tenerife South", "New York (Jf Kennedy)": "New York (JFK)", "Usa": "USA",
  "Irish Republic": "Ireland", "Portugal(Excluding Madeira)": "Portugal", "Portugal(Madeira)": "Portugal (Madeira)",
  "Spain(Canary Islands)": "Spain (Canary Islands)", "Ireland West(Knock)": "Ireland West (Knock)",
  "Cardiff Wales": "Cardiff", "Frankfurt Main": "Frankfurt",
};
export const place = (s) => { const t = title(s).replace(/ (Of|De|La|Del) /g, (m) => m.toLowerCase()); return ROUTE_FIX[t] ?? t; };
export const brand = (n) => { for (const [re, b] of BRAND) if (re.test(n)) return b; return n; };
export const title = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\(george best\)/i, "(George Best)");

// Sum scheduled rows (arrivals by default) into groups keyed by keyFn.
export function group(rows, keyFn, dir = "A") {
  const m = {};
  for (const x of rows) {
    if (x.sc !== "S" || x.ad !== dir) continue;
    if (!x.n && !x.c) continue;
    const k = keyFn(x); const g = (m[k] ??= { flights: 0, cancelled: 0, late3: 0, avg: 0 });
    g.flights += x.n; g.cancelled += x.c; g.late3 += (x.n * x.late3pct) / 100; g.avg += x.n * x.avg;
  }
  return m;
}

export const fin = (name, g) => ({
  name, flights: g.flights, cancelled: g.cancelled, late3h: Math.round(g.late3),
  pctLate3h: +(100 * g.late3 / g.flights).toFixed(2),
  pctCancelled: +(100 * g.cancelled / (g.flights + g.cancelled)).toFixed(2),
  avgDelayMin: +(g.avg / g.flights).toFixed(1),
});
