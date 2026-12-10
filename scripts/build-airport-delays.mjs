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

const arrivals = group(rows, (x) => x.ap);
const keep = Object.keys(arrivals).filter((k) => arrivals[k].flights >= 10000);
const ranked = keep.map((k) => fin(k, arrivals[k])).sort((a, b) => comb(b) - comb(a));

const months = fs.readdirSync(monthDir).filter((f) => /^m\d{6}\.csv$/.test(f)).sort()
  .map((f) => ({ month: f.slice(1, 7), rows: readCsv(path.join(monthDir, f)) }));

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

const out = { year: +year, source: "UK Civil Aviation Authority, Annual and monthly Punctuality Statistics Full Analysis (scheduled flights)", airports };
fs.writeFileSync(`data/airport-delays-${year}.json`, JSON.stringify(out, null, 1));
for (const a of airports) console.log(a.slug, a.rank, a.arrivals.flights, comb(a.arrivals), a.byMonth.length, a.worstRoutes[0]?.name, a.airlines.map((x) => x.name).join(","));
