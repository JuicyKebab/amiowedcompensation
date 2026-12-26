// Usage: node scripts/build-route-ranking.mjs <ytd-or-annual-csv> <year> "<period label>" [minArrivals]
// National ranking of UK routes (UK airport <- origin) by share of scheduled arrivals 3h+ late or cancelled.
import fs from "fs";
import { readCsv, title, place, group, fin } from "./caa-lib.mjs";

const [, , file, year, period, min = "500"] = process.argv;
const rows = readCsv(file);
const comb = (r) => +(r.pctLate3h + r.pctCancelled).toFixed(2);
const slug = (s) => s.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const g = group(rows, (x) => `${x.ap}|${x.od}|${x.odc}`);
const routes = Object.entries(g)
  .filter(([, v]) => v.flights >= +min)
  .map(([k, v]) => {
    const [ap, od, odc] = k.split("|");
    return { ...fin(`${place(od)} to ${title(ap)}`, v), to: title(ap), toSlug: slug(title(ap)), from: place(od), country: place(odc) };
  })
  .sort((a, b) => comb(b) - comb(a));

const out = { year: +year, period, minArrivals: +min, routeCount: routes.length, source: "UK Civil Aviation Authority, monthly Punctuality Statistics Full Analysis (scheduled arrivals)", worst: routes.slice(0, 50), mostCancelled: [...routes].sort((a, b) => b.pctCancelled - a.pctCancelled).slice(0, 20), mostLate: [...routes].sort((a, b) => b.pctLate3h - a.pctLate3h).slice(0, 20) };
fs.writeFileSync(`data/route-ranking-${year}.json`, JSON.stringify(out, null, 1));
console.log(routes.length, "routes");
for (const r of routes.slice(0, 15)) console.log(r.name, r.flights, comb(r), r.pctCancelled, r.pctLate3h);
