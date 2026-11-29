// Build a real .xlsx (no deps): post # -> image files, caption, hashtags.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { deflateRawSync } from "node:zlib";

const dir = "C:/Users/sncka/OneDrive/Bureaublad/Projecten/flightcomp/social";

const md = readFileSync(dir + "/CAPTIONS.md", "utf8");
const cap = {};
for (const m of md.matchAll(/^## (\d+)\. (.+?)\n\n([\s\S]*?)\n\n---/gm)) cap[+m[1]] = { title: m[2].trim(), caption: m[3].trim() };

const files = {};
for (const f of readdirSync(dir + "/posts")) {
  const n = +f.slice(0, 2);
  files[n] = { folder: f, pngs: readdirSync(`${dir}/posts/${f}`).filter(x => x.endsWith(".png")).sort() };
}

const BASE = "#flightdelay #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #delayedflight #flightcancelled #traveltricks";
const TAGS = {
  1: BASE, 2: BASE,
  3: "#flightdelay #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #delayedflight #600euro #traveltricks",
  4: "#flightdelay #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #delayedflight #flightdelayed #traveltricks",
  5: "#flightcancelled #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #cancelledflight #traveltricks",
  6: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #extraordinarycircumstances #flightdelay #traveltips #delayedflight #traveltricks",
  7: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #flightdelay #traveltips #delayedflight #airlinefail #traveltricks",
  8: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #moneysavingtips #flightdelay #claimyourrights #traveltricks",
  9: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #howtoclaim #flightdelay #delayedflight #traveltricks",
  10: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #travelchecklist #delayedflight #traveltricks",
  11: "#eu261 #uk261 #flightcompensation #passengerrights #knowyourrights #brexit #traveltips #flightdelay #ukvseu #traveltricks",
  12: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #longhaul #traveltips #flightdelay #delayedflight #traveltricks",
  13: "#ryanair #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #ryanairdelay #traveltricks",
  14: "#britishairways #flightcompensation #uk261 #eu261 #passengerrights #knowyourrights #traveltips #flightdelay #badelay #traveltricks",
  15: "#easyjet #flightcompensation #uk261 #eu261 #passengerrights #knowyourrights #traveltips #flightdelay #easyjetdelay #traveltricks",
  16: "#jet2 #jet2holidays #flightcompensation #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #packageholiday #traveltricks",
  17: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #extraordinarycircumstances #traveltips #flightdelay #airlinefail #traveltricks",
  18: "#flightdelay #passengerrights #eu261 #uk261 #righttocare #knowyourrights #traveltips #flightcompensation #stuckatairport #traveltricks",
  19: "#flightcancelled #passengerrights #eu261 #uk261 #knowyourrights #refund #traveltips #flightcompensation #cancelledflight #traveltricks",
  20: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #claimdeadline #delayedflight #traveltricks",
  21: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #refund #traveltips #flightdelay #flightcancelled #traveltricks",
  22: "#missedconnection #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #connectingflight #traveltricks",
  23: "#codeshare #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #operatingcarrier #traveltricks",
  24: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #mythbusting #traveltips #flightdelay #delayedflight #traveltricks",
  25: "#downgraded #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #airlinefail #traveltricks",
  26: "#deniedboarding #overbooked #flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #traveltricks",
  27: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #budgettravel #delayedflight #traveltricks",
  28: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #compensationguide #delayedflight #traveltricks",
  29: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #moneysavingtips #traveltips #flightdelay #claimyourrights #traveltricks",
  30: "#flightcompensation #eu261 #uk261 #passengerrights #knowyourrights #traveltips #flightdelay #checkyourflight #delayedflight #traveltricks",
};

const header = ["Post #", "Format", "Image file(s)", "Title", "Caption", "Hashtags"];
const rows = [header];
for (let n = 1; n <= 30; n++) {
  const f = files[n], c = cap[n] || {};
  rows.push([String(n), f.pngs.length > 1 ? `Carousel (${f.pngs.length})` : "Single",
    f.pngs.map(p => `${f.folder}/${p}`).join("\n"), c.title || "", c.caption || "", TAGS[n] || BASE]);
}

const xe = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const colLetter = (i) => { let s = ""; i++; while (i) { s = String.fromCharCode(65 + (i - 1) % 26) + s; i = Math.floor((i - 1) / 26); } return s; };
const sheetRows = rows.map((r, ri) => `<row r="${ri + 1}">` + r.map((v, ci) =>
  `<c r="${colLetter(ci)}${ri + 1}" t="inlineStr" s="${ri === 0 ? 1 : 2}"><is><t xml:space="preserve">${xe(v).replace(/\n/g, "&#10;")}</t></is></c>`).join("") + `</row>`).join("");
const cols = `<cols><col min="1" max="1" width="7" customWidth="1"/><col min="2" max="2" width="13" customWidth="1"/><col min="3" max="3" width="30" customWidth="1"/><col min="4" max="4" width="36" customWidth="1"/><col min="5" max="5" width="72" customWidth="1"/><col min="6" max="6" width="60" customWidth="1"/></cols>`;
const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${sheetRows}</sheetData></worksheet>`;
const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF075985"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="left" wrapText="1"/></xf><xf applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs></styleSheet>`;
const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="30 posts" sheetId="1" r:id="rId1"/></sheets></workbook>`;
const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`;

const entries = [["[Content_Types].xml", contentTypes], ["_rels/.rels", rootRels], ["xl/workbook.xml", workbookXml], ["xl/_rels/workbook.xml.rels", wbRels], ["xl/styles.xml", stylesXml], ["xl/worksheets/sheet1.xml", sheetXml]];
const crcTable = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (buf) => { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const local = [], central = []; let offset = 0;
for (const [nameS, dataS] of entries) {
  const nb = Buffer.from(nameS, "utf8"), data = Buffer.from(dataS, "utf8"), comp = deflateRawSync(data), crc = crc32(data);
  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(8, 8);
  lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(data.length, 22); lh.writeUInt16LE(nb.length, 26);
  local.push(lh, nb, comp);
  const ch = Buffer.alloc(46);
  ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(8, 10);
  ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(comp.length, 20); ch.writeUInt32LE(data.length, 24); ch.writeUInt16LE(nb.length, 28); ch.writeUInt32LE(offset, 42);
  central.push(ch, nb); offset += lh.length + nb.length + comp.length;
}
const centralBuf = Buffer.concat(central), localBuf = Buffer.concat(local), eocd = Buffer.alloc(22);
eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(entries.length, 8); eocd.writeUInt16LE(entries.length, 10);
eocd.writeUInt32LE(centralBuf.length, 12); eocd.writeUInt32LE(localBuf.length, 16);
writeFileSync(dir + "/AmIOwed-30-posts.xlsx", Buffer.concat([localBuf, centralBuf, eocd]));
console.log("wrote AmIOwed-30-posts.xlsx (" + (rows.length - 1) + " posts)");
