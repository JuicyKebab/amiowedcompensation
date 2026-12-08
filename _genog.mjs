// Genereert app/opengraph-image.png in het Wayfind-thema: papier, inkt, amber cijfers op een inktbord.
// Alleen echte bedragen uit lib/rules.js. Lettertype: Chivo Mono (officiele statische TTF's, SIL OFL 1.1,
// app/_wayfind/fonts). Draaien: node _genog.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { RULES } from "./lib/rules.js";

const font = (f) => readFileSync(new URL(`./app/_wayfind/fonts/${f}`, import.meta.url));
const C = { paper: "#edf0f4", ink: "#0a0d13", rule: "#34383f", muted: "#b2b8bf", amber: "#f4b522" };
const uk = RULES.UK261, eu = RULES.EU261;
const bands = [["up to 1,500 km", "short"], ["1,500-3,500 km", "medium"], ["over 3,500 km", "long"]];

const row = (cells, head) => h("div", { style: { display: "flex", alignItems: "baseline", borderBottom: `${head ? 3 : 1}px solid ${head ? C.paper : C.rule}`, padding: "14px 0" } },
  cells.map((c, i) => h("span", { key: i, style: { width: i ? 150 : 250, fontSize: head ? 22 : i ? 40 : 24, fontWeight: i && !head ? 800 : 500, color: head ? C.muted : i ? C.amber : C.paper } }, c)));

const card = h("div", { style: { width: "100%", height: "100%", display: "flex", background: C.paper, fontFamily: "Chivo Mono", borderBottom: `14px solid ${C.ink}` } },
  h("div", { style: { display: "flex", flexDirection: "column", justifyContent: "space-between", width: 560, padding: "60px 0 56px 64px" } },
    h("span", { style: { fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", color: C.ink } }, "AmIOwed"),
    h("span", { style: { fontSize: 62, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.ink } }, "Flight delayed or cancelled? See what you’re owed."),
    h("span", { style: { fontSize: 24, fontWeight: 500, color: "#4f5663" } }, "UK261 and EU261. Claim it free yourself, or via an agency.")),
  h("div", { style: { display: "flex", flexDirection: "column", justifyContent: "center", margin: "56px 56px 56px 32px", padding: "8px 36px", flex: 1, background: C.ink } },
    row(["Distance", "UK261", "EU261"], true),
    ...bands.map(([k, b]) => row([k, `${uk.symbol}${uk.bands[b]}`, `${eu.symbol}${eu.bands[b]}`]))));

const res = new ImageResponse(card, {
  width: 1200, height: 630,
  fonts: [
    { name: "Chivo Mono", data: font("ChivoMono-Medium.ttf"), weight: 500, style: "normal" },
    { name: "Chivo Mono", data: font("ChivoMono-ExtraBold.ttf"), weight: 800, style: "normal" },
  ],
});
writeFileSync("app/opengraph-image.png", Buffer.from(await res.arrayBuffer()));
console.log("written app/opengraph-image.png");
