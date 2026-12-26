// Usage: node scripts/check-market.mjs <lang>  -> validates lib/i18n/<lang>.js against lib/i18n/SCHEMA.md
const lang = process.argv[2];
const m = (await import(`../lib/i18n/${lang}.js`)).default;
const err = [];
const str = (v, p, max) => { if (typeof v !== "string" || !v.trim()) err.push(`${p} missing`); else { if (max && v.length > max) err.push(`${p} too long (${v.length}>${max})`); if (/[—–]/.test(v) && !/\d–\d/.test(v)) err.push(`${p} has a dash`); if (/<[a-z]/i.test(v)) err.push(`${p} has HTML`); } };
for (const k of ["lang", "hreflang", "country"]) str(m[k], k);
if (m.lang !== lang) err.push("lang mismatch");
for (const k of ["extraordinary", "letter"]) { str(m.slugs?.[k], `slugs.${k}`); if (!/^[a-z0-9-]+$/.test(m.slugs?.[k] || "")) err.push(`slugs.${k} not ascii-hyphen`); }
for (const k of "onThisPage writtenBy lastUpdated amountsChecked generalInfo checkTitle checkText checkButton letterLink extraordinaryLink englishVersion sources faqTitle copyLetter".split(" ")) str(m.ui?.[k], `ui.${k}`);
for (const kind of ["pillar", "extraordinary", "letter"]) {
  const p = m[kind]; if (!p) { err.push(`${kind} missing`); continue; }
  str(p.title, `${kind}.title`, 60); str(p.metaDescription, `${kind}.metaDescription`, 160); str(p.h1, `${kind}.h1`); str(p.lead, `${kind}.lead`);
  if (!Array.isArray(p.sections) || !p.sections.length) err.push(`${kind}.sections empty`);
  for (const [i, s] of (p.sections || []).entries()) { str(s.id, `${kind}.sections[${i}].id`); str(s.h2, `${kind}.sections[${i}].h2`); (s.paras || []).forEach((t, j) => str(t, `${kind}.sections[${i}].paras[${j}]`)); (s.list || []).forEach((t, j) => str(t, `${kind}.sections[${i}].list[${j}]`)); if (s.table) s.table.rows.forEach((r, j) => { if (r.length !== s.table.head.length) err.push(`${kind}.sections[${i}].table row ${j} width`); }); }
  if (!Array.isArray(p.faqs) || p.faqs.length < 3) err.push(`${kind}.faqs < 3`);
  (p.faqs || []).forEach((f, i) => { str(f.q, `${kind}.faqs[${i}].q`); str(f.a, `${kind}.faqs[${i}].a`); });
}
str(m.letter?.template, "letter.template");
if (!m.sources?.length) err.push("sources empty");
const all = JSON.stringify(m);
for (const bad of ["€220", "€350", "€520", "£"]) if (all.includes(bad)) err.push(`contains ${bad} (EU amounts are €250/€400/€600)`);
console.log(err.length ? `FAIL ${lang}\n- ` + err.join("\n- ") : `OK ${lang}`);
process.exit(err.length ? 1 : 0);
