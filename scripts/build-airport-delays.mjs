// Usage: node scripts/build-airport-delays.mjs <annual-arrival-departure.csv> <dir-with-monthly-csvs> <year>
// Per-airport breakdown (airlines, routes, months, departures) from the UK CAA punctuality CSVs.
// Monthly files must be named m<YYYYMM>.csv.
import fs from "fs";
import path from "path";
import { readCsv, brand, title, place, group, fin } from "./caa-lib.mjs";

const [, , annualFile, monthDir, year = "2025"] = process.argv;
const rows = readCsv(annualFile);
const comb = (r) => +(r.pctLate3h + r.pctCancelled).toFixed(2);
const slugify = (s) => s.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const months = fs.readdirSync(monthDir).filter((f) => /^m\d{6}\.csv$/.test(f)).sort()
  .map((f) => ({ month: f.slice(1, 7), rows: readCsv(path.join(monthDir, f)) }));
// Threshold 10,000 arrivals a year, scaled for a part year (year-to-date runs).
const minFlights = Math.round((10000 * Math.min(12, months.length || 12)) / 12);
const arrivals = group(rows, (x) => x.ap);
const keep = Object.keys(arrivals).filter((k) => arrivals[k].flights >= minFlights);
const ranked = keep.map((k) => fin(k, arrivals[k])).sort((a, b) => comb(b) - comb(a));

const airports = keep.map((ap) => {
  const own = rows.filter((x) => x.ap === ap);
  const a = fin(title(ap), arrivals[ap]);
  const dep = Object.values(group(own, () => "d", "D"))[0];
  const airlines = Object.entries(group(own, (x) => brand(x.al)))
    .filter(([, g]) => g.flights >= 1000).map(([k, g]) => fin(k, g))
    .sort((x, y) => y.flights - x.flights).slice(0, 8);
  const routes = Object.entries(group(own, (x) => `${place(x.od)}|${place(x.odc)}`))
    .filter(([, g]) => g.flights >= 300).map(([k, g]) => { const [city, country] = k.split("|"); return { ...fin(city, g), country }; });
  const worstRoutes = [...routes].sort((x, y) => comb(y) - comb(x)).slice(0, 5);
  const busiestRoutes = [...routes].sort((x, y) => y.flights - x.flights).slice(0, 5);
  const byMonth = months.map(({ month, rows: mr }) => {
    const g = Object.values(group(mr.filter((x) => x.ap === ap), () => "m"))[0];
    return g ? { month, ...fin(month, g) } : null;
  }).filter(Boolean).map(({ name, ...r }) => r);
  return {
    slug: slugify(title(ap)), name: a.name, arrivals: a, departures: dep ? fin("departures", dep) : null,
    rank: ranked.findIndex((r) => r.name === ap) + 1, of: ranked.length,
    airlines, worstRoutes, busiestRoutes, routeCount: routes.length, byMonth,
  };
});

// Same months of the previous year, from its byMonth rows, so part-year runs compare like with like.
const prevFile = `data/airport-delays-${+year - 1}.json`;
const prev = fs.existsSync(prevFile) ? JSON.parse(fs.readFileSync(prevFile, "utf8")) : null;
const mm = new Set(months.map((m) => m.month.slice(4)));
for (const a of airports) {
  const p = prev?.airports.find((x) => x.slug === a.slug);
  const rowsP = p ? p.byMonth.filter((m) => mm.has(m.month.slice(4))) : [];
  if (rowsP.length === mm.size) {
    const fl = rowsP.reduce((t, m) => t + m.flights, 0), ca = rowsP.reduce((t, m) => t + m.cancelled, 0), l3 = rowsP.reduce((t, m) => t + m.late3h, 0);
    a.prev = { year: +year - 1, pctLate3h: +(100 * l3 / fl).toFixed(2), pctCancelled: +(100 * ca / (fl + ca)).toFixed(2) };
  }
}
const MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const first = months[0]?.month, last = months.at(-1)?.month;
const partYear = months.length > 0 && months.length < 12;
const period = partYear ? `${MN[+first.slice(4) - 1]} to ${MN[+last.slice(4) - 1]} ${year}` : `${year}`;
const out = { year: +year, period, partYear, from: first ? `${first.slice(0, 4)}-${first.slice(4)}` : `${year}-01`, to: last ? `${last.slice(0, 4)}-${last.slice(4)}` : `${year}-12`, source: "UK Civil Aviation Authority, Annual and monthly Punctuality Statistics Full Analysis (scheduled flights)", airports };
fs.writeFileSync(`data/airport-delays-${year}.json`, JSON.stringify(out, null, 1));
for (const a of airports) console.log(a.slug, a.rank, a.arrivals.flights, comb(a.arrivals), a.byMonth.length, a.worstRoutes[0]?.name, a.airlines.map((x) => x.name).join(","));
