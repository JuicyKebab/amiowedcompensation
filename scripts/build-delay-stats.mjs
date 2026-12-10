// Usage: node scripts/build-delay-stats.mjs <caa-annual-arrival-departure.csv> <year>
// Source: UK CAA "Annual Punctuality Statistics Full Analysis Arrival Departure" (CSV).
import fs from "fs";
import { readCsv, brand, title, group, fin } from "./caa-lib.mjs";
const [, , file, year = "2025"] = process.argv;
const rows = readCsv(file);
const airlines = Object.entries(group(rows, (x) => brand(x.al))).map(([k, g]) => fin(k, g)).filter((a) => a.flights >= 10000);
const airports = Object.entries(group(rows, (x) => x.ap)).map(([k, g]) => fin(title(k), g)).filter((a) => a.flights >= 10000);
const all = Object.values(group(rows, () => "all"))[0];
const out = { year: +year, source: "UK Civil Aviation Authority, Annual Punctuality Statistics Full Analysis (arrivals, scheduled flights)", total: fin("All", all), airlines, airports };
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(`data/delay-stats-${year}.json`, JSON.stringify(out, null, 1));
console.log(out.total, airlines.length, airports.length);
