// Usage: node scripts/build-delay-stats.mjs <caa-annual-arrival-departure.csv> <year>
// Source: UK CAA "Annual Punctuality Statistics Full Analysis Arrival Departure" (CSV).
import fs from "fs";
const [, , file, year = "2025"] = process.argv;
function parse(t) {
  const rows = [];
  for (const line of t.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    if (!line) continue;
    const o = []; let cur = "", q = false;
    for (const c of line) { if (c === '"') q = !q; else if (c === "," && !q) { o.push(cur); cur = ""; } else cur += c; }
    o.push(cur); rows.push(o);
  }
  return rows;
}
const rows = parse(fs.readFileSync(file, "utf8")); const h = rows.shift();
const ix = (n) => { const i = h.indexOf(n); if (i < 0) throw new Error("missing column " + n); return i; };
const C = { ap: ix("reporting_airport"), al: ix("airline_name"), ad: ix("arrival_departure"), sc: ix("scheduled_charter"), m: ix("number_flights_matched"), c: ix("number_flights_cancelled"), a: ix("flights_between_181_and_360_minutes_late_percent"), b: ix("flights_more_than_360_minutes_late_percent"), av: ix("average_delay_mins") };
const BRAND = [
  [/^EASYJET/, "easyJet"], [/^RYANAIR/, "Ryanair"], [/^WIZZ/, "Wizz Air"], [/^BA |^BRITISH AIRWAYS/, "British Airways"],
  [/^TUI/, "TUI"], [/^JET2/, "Jet2"], [/^LOGANAIR/, "Loganair"], [/^VIRGIN ATLANTIC/, "Virgin Atlantic"],
  [/^AER LINGUS/, "Aer Lingus"], [/^VUELING/, "Vueling"], [/^KLM/, "KLM"], [/^LUFTHANSA/, "Lufthansa"],
];
const brand = (n) => { for (const [re, b] of BRAND) if (re.test(n)) return b; return n; };
const title = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\(george best\)/i, "(George Best)");
function group(keyFn) {
  const m = {};
  for (const x of rows) {
    if (x[C.sc] !== "S" || x[C.ad] !== "A") continue;
    const n = +x[C.m], c = +x[C.c]; if (!n && !c) continue;
    const k = keyFn(x); const g = (m[k] ??= { flights: 0, cancelled: 0, late3: 0, avg: 0 });
    g.flights += n; g.cancelled += c; g.late3 += (n * (+x[C.a] + +x[C.b])) / 100; g.avg += n * +x[C.av];
  }
  return m;
}
const fin = (name, g) => ({ name, flights: g.flights, cancelled: g.cancelled, late3h: Math.round(g.late3), pctLate3h: +(100 * g.late3 / g.flights).toFixed(2), pctCancelled: +(100 * g.cancelled / (g.flights + g.cancelled)).toFixed(2), avgDelayMin: +(g.avg / g.flights).toFixed(1) });
const airlines = Object.entries(group((x) => brand(x[C.al]))).map(([k, g]) => fin(k, g)).filter((a) => a.flights >= 10000);
const airports = Object.entries(group((x) => x[C.ap])).map(([k, g]) => fin(title(k), g)).filter((a) => a.flights >= 10000);
const all = Object.values(group(() => "all"))[0];
const out = { year: +year, source: "UK Civil Aviation Authority, Annual Punctuality Statistics Full Analysis (arrivals, scheduled flights)", total: fin("All", all), airlines, airports };
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(`data/delay-stats-${year}.json`, JSON.stringify(out, null, 1));
console.log(out.total, airlines.length, airports.length);
