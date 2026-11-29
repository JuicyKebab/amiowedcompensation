// Generates all 30 AmIOwed Instagram posts (static + carousels) as PNGs + captions.
// Real statutory data only (UK261/EU261 amounts & rules, VERIFIED date). No invented figures.
import { writeFileSync, mkdirSync, rmSync } from "node:fs";

const VERIFIED = "2026-10-05";
const URL = "amiowedcompensation.com";
// light theme
const BG = "#f4f7fb", INK = "#0f172a", SUB = "#475569", LINE = "#dbe3ec";
const SKY = "#0369a1", SKY_D = "#075985", MONEY = "#047857", AMBER = "#b45309";

const posts = [];
const P = (n, folder, title, caption, slides) => posts.push({ n, folder, title, caption, slides });
const CTA = (path = "") => ({ t: "cta", path });

P(1, "01-whats-it-worth", "What's a delayed flight actually worth?",
`Not a vague "you might get something". The amount is fixed by law, set by how far you were flying.\n\nSwipe for the bands. Then check your flight free in 60 seconds, link in bio.\n\nNot legal advice · not a claim agency · claiming direct is free`,
[
  { t: "cover", kicker: "THE AMOUNTS", h: "What's a delayed flight *worth*?", sub: "It's fixed by law, by distance. Not guesswork." },
  { t: "tiers", label: "Arrival delayed 3+ hours", note: `Same distance bands under UK261 and EU261. Verified ${VERIFIED}.` },
  { t: "point", no: "", term: "Why it's the distance, not the ticket", body: "The compensation is a flat statutory sum per band. A £40 fare and a £400 fare in the same band are owed the same.", ex: "" },
  CTA(""),
]);

P(2, "02-how-it-works", "How AmIOwed works",
`No login, no "we'll take 35%". A free check, a plain-English answer, and a claim letter you send yourself.\n\nWe only earn if you choose a paid agency through a link. That's it.\n\nNot legal advice · not a claim agency · #ad`,
[
  { t: "cover", kicker: "THE HONEST VERSION", h: "How AmIOwed *works*", sub: "What we do, and what we don't." },
  { t: "point", no: "01", term: "Check your flight, free", body: "Enter the route and delay. We tell you if UK261 or EU261 likely applies, and the amount.", ex: "" },
  { t: "point", no: "02", term: "Claim it yourself", body: "We generate the letter. You send it to the airline. Claiming direct costs nothing.", ex: "" },
  { t: "point", no: "03", term: "Or use an agency (optional)", body: "If you'd rather hand it off, agencies take a 15-35% success fee. We may earn a commission there.", ex: "DIY route always shown first." },
  CTA(""),
]);

P(3, "03-owed-600", "Delayed 3+ hours? You could be owed EUR 600",
`Three hours late at your final stop, on a long-haul flight the airline could control? That's up to €600 under EU261, or £520 under UK261.\n\nCheck yours free, link in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "amount", big: "€600", unit: "up to", lead: "Delayed 3+ hours on a long-haul flight", rows: [["EU261 (over 3,500 km)", "€600"], ["UK261 (over 3,500 km)", "£520"]], note: `Within the airline's control. Verified ${VERIFIED}.`, path: "" }]);

P(4, "04-three-hour-rule", "The 3-hour rule, explained",
`It's not about take-off. What counts is how late you landed at your final destination. Two hours on the tarmac but landed on time? No claim. Landed 3h+ late? Possibly yes.\n\nGuide in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "It's the arrival that counts", big: "3 hours late *at your final destination* is the line.", body: "Not departure. Not the tarmac wait. If you landed under three hours late, there's no fixed compensation, however stressful the day was.", note: `Verified ${VERIFIED}.`, path: "flight-delay-compensation" }]);

P(5, "05-cancelled-14-days", "Cancelled with under 14 days' notice?",
`If the airline cancelled your flight less than 14 days before departure, you may be owed compensation on top of a refund or rebooking.\n\nMore than 14 days' warning? Usually not. Check yours in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "The 14-day window", big: "Cancelled *under 14 days* before departure? You may be owed.", body: "Short-notice cancellations carry the same compensation bands as long delays, unless the cause was outside the airline's control.", note: `Verified ${VERIFIED}.`, path: "eu261" }]);

P(6, "06-extraordinary", "What counts as 'extraordinary circumstances'",
`This is the phrase airlines lean on to say no. Sometimes they're right, often they're not. Know the line.\n\nSwipe. Then check your flight free in bio.\n\nNot legal advice · claiming direct is free`,
[
  { t: "cover", kicker: "THE GET-OUT CLAUSE", h: "'Extraordinary *circumstances*'", sub: "The line between a paid claim and a rejected one." },
  { t: "twocol", label: "Usually NO compensation", items: ["Extreme weather", "Air traffic control strikes", "Security risks", "Political unrest"], label2: "Usually DUE compensation", items2: ["Routine technical faults", "Crew scheduling problems", "Overbooking", "Knock-on delays from the above"] },
  { t: "point", no: "", term: "Always keep the airline's stated reason", body: "The written reason is what makes or breaks the claim. Airlines sometimes label ordinary faults as 'extraordinary'. Save the email.", ex: "" },
  CTA("eu261"),
]);

P(7, "07-weather-vs-technical", "Weather or technical fault: who pays?",
`A storm that grounds everyone? That's on nobody, no compensation. A technical fault the airline should have caught? That's on them, and it's payable.\n\nGuide in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "twocol", label: "Airline off the hook", items: ["Extreme weather", "ATC strike", "Security alert", "Bird strike"], label2: "Airline pays", items2: ["Routine technical fault", "Crew rostering", "Overbooking", "Maintenance backlog"], path: "eu261", lead: "Same delay, different outcome" }]);

P(8, "08-agencies-35", "Claiming is free. Agencies take up to 35%.",
`A claim agency can be handy if you'd rather not deal with it. But on a €600 payout, a 35% fee is €210 gone, for a letter you can send yourself.\n\nWe show the free route first. Link in bio.\n\nNot legal advice · not a claim agency · #ad`,
[{ t: "amount", big: "€210", unit: "a 35% fee on €600 =", lead: "The same letter, sent yourself, is free", rows: [["You claim direct", "€600 → you keep €600"], ["Agency at 35%", "€600 → you keep €390"]], note: "Agencies charge a success fee, typically 15-35%.", path: "claim-letter" }]);

P(9, "09-claim-4-steps", "How to claim yourself, in 4 steps",
`It's more admin than difficulty. Four steps, no agency, no fee.\n\nSwipe. We generate the letter for you, free, link in bio.\n\nNot legal advice · claiming direct is free`,
[
  { t: "cover", kicker: "DIY, NO FEE", h: "Claim it *yourself*, in 4 steps", sub: "More admin than difficulty." },
  { t: "point", no: "01", term: "Confirm you qualify", body: "3+ hours late at your final stop, or cancelled under 14 days out, and within the airline's control.", ex: "" },
  { t: "point", no: "02", term: "Gather your proof", body: "Booking reference, boarding passes, and the airline's written reason for the disruption.", ex: "" },
  { t: "point", no: "03", term: "Send the claim letter", body: "Write to the airline citing UK261 or EU261 and the amount. We draft it for you.", ex: "" },
  { t: "point", no: "04", term: "Escalate if ignored", body: "No reply or a wrongful 'no'? Take it to the CAA (UK) or the national enforcement body.", ex: "" },
  CTA("claim-letter"),
]);

P(10, "10-evidence", "What evidence to keep",
`Most claims that fail, fail on proof, not principle. Keep these from the moment things go wrong.\n\nSwipe for the checklist. Letter generator in bio.\n\nNot legal advice · claiming direct is free`,
[
  { t: "cover", kicker: "CHECKLIST", h: "What evidence to *keep*", sub: "Claims fail on proof, not principle." },
  { t: "list", label: "Save these", items: [
    "Booking reference and e-ticket",
    "Boarding passes (photo them)",
    "The airline's written reason for the delay",
    "Departure + actual arrival times",
    "Receipts for food, transport, hotel",
  ] },
  CTA("claim-letter"),
]);

P(11, "11-eu-vs-uk", "EU261 vs UK261: the difference",
`Same rules, different currency and enforcer, since the UK kept EU261 in its own law after Brexit.\n\nSwipe. Check which one covers your flight, in bio.\n\nNot legal advice · claiming direct is free`,
[
  { t: "cover", kicker: "WHICH ONE COVERS YOU", h: "EU261 vs *UK261*", sub: "Same structure. Different currency and enforcer." },
  { t: "table", head: ["Band", "EU261", "UK261"], rows: [["Up to 1,500 km", "€250", "£220"], ["1,500-3,500 km", "€400", "£350"], ["Over 3,500 km", "€600", "£520"]] },
  { t: "point", no: "", term: "Which applies to your flight?", body: "Broadly: departing the EU → EU261; departing the UK → UK261. The operating airline's base can matter on arrivals.", ex: `Verified ${VERIFIED}.` },
  CTA("uk261-vs-eu261"),
]);

P(12, "12-longhaul-catch", "The long-haul catch: when EUR 600 becomes EUR 300",
`On the longest band, a 3-to-4-hour delay can be compensated at half, so €600 becomes €300 (£520 → £260). Cross four hours and it's the full amount.\n\nCheck yours in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "The halving rule", big: "On long-haul, 3-4 hours late can pay *half*.", body: "€600 drops to €300, £520 to £260, if you landed between three and four hours late on a flight over 3,500 km. Past four hours, it's the full sum.", note: `Verified ${VERIFIED}.`, path: "eu261" }]);

P(13, "13-ryanair", "Ryanair contests claims. Keep this.",
`Ryanair is known for firmly pushing back on anything it calls extraordinary. Your defence is the airline's own written reason, so save it.\n\nCheck your Ryanair flight in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Ryanair · EU (Irish) carrier", big: "Save Ryanair's *stated reason* in writing.", body: "EU departures fall under EU261, UK departures under UK261. Ryanair firmly contests claims it considers extraordinary, so the written cause is your strongest evidence.", note: `Verified ${VERIFIED}.`, path: "ryanair" }]);

P(14, "14-british-airways", "British Airways delay: UK261 or EU261?",
`BA is the UK flag carrier. Most of its UK departures fall under UK261, most EU departures under EU261, and routine technical faults are within its control.\n\nCheck your BA flight in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "British Airways · UK carrier", big: "UK departures → *UK261*. EU departures → EU261.", body: "A full-service network means most BA disruption from technical or crew issues is within its control, and payable. Check the band by distance.", note: `Verified ${VERIFIED}.`, path: "british-airways" }]);

P(15, "15-easyjet", "easyJet short-haul: which band are you in?",
`easyJet flies short-haul across the UK and Europe, so most routes sit in the lower bands: €250 or €400 (£220 or £350).\n\nFind your exact band in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "easyJet · UK carrier", big: "Short-haul usually means the *lower* bands.", body: "UK departures under UK261, EU departures under EU261, almost always €250/€400 or £220/£350 by distance. The 3-hour rule still applies.", note: `Verified ${VERIFIED}.`, path: "easyjet" }]);

P(16, "16-jet2", "Jet2 holiday flight delayed? Still covered.",
`Flying with Jet2, even as part of a Jet2holidays package? UK departures still fall under UK261. A package booking doesn't remove the right.\n\nCheck yours in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Jet2 · UK leisure carrier", big: "A *package* flight is still covered.", body: "Jet2 UK departures fall under UK261 even on a Jet2holidays booking. The compensation is separate from any package refund.", note: `Verified ${VERIFIED}.`, path: "jet2" }]);

P(17, "17-whose-fault", "Was it really the airline's fault?",
`'It was out of our hands' is the airline's favourite line. It only holds for genuine extraordinary events, not routine faults they could manage.\n\nGuide in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Don't take 'no' at face value", big: "'Out of our hands' only covers the *extraordinary*.", body: "Weather and ATC strikes, yes. A technical fault, a crew shortage, or a knock-on from an earlier delay, usually no. Ask for the reason in writing.", note: `Verified ${VERIFIED}.`, path: "eu261" }]);

P(18, "18-right-to-care", "Your right to food and a hotel in a long delay",
`Separate from compensation, a long delay triggers a right to care: meals, calls, and a hotel plus transfers if you're stuck overnight. Even in 'extraordinary' cases.\n\nSwipe. Guide in bio.\n\nNot legal advice · claiming direct is free`,
[
  { t: "cover", kicker: "RIGHT TO CARE", h: "Food and a *hotel*, on the airline", sub: "Separate from compensation. Owed even when weather isn't their fault." },
  { t: "list", label: "During a long delay, you're owed", items: [
    "Meals and refreshments for the wait",
    "Two phone calls or emails",
    "A hotel if you're delayed overnight",
    "Transfers between airport and hotel",
  ] },
  { t: "point", no: "", term: "Keep every receipt", body: "If the airline doesn't arrange care, pay reasonably and reclaim it. The receipts are how you get it back.", ex: "" },
  CTA("eu261"),
]);

P(19, "19-rebook-or-refund", "Rebooked or refunded: your choice, not theirs",
`When a flight is cancelled, the choice between a replacement flight and a full refund is yours. The airline can't force a voucher on you.\n\nGuide in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Cancellation rights", big: "Rebooking or a full refund is *your* call.", body: "The airline must offer the choice, and a cash refund means cash, not a voucher you didn't ask for. Compensation can still apply on top.", note: `Verified ${VERIFIED}.`, path: "eu261" }]);

P(20, "20-time-limit", "How long do you have to claim?",
`You're rarely too late. Claim windows run in years, not weeks, up to six years in the UK, and vary by country elsewhere.\n\nThat delay from last year may still count. Check in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "You're probably not too late", big: "Claim windows are *years*, not weeks.", body: "In the UK you generally have up to six years; other countries differ. An old delay or cancellation may still be worth claiming.", note: `Verified ${VERIFIED}.`, path: "" }]);

P(21, "21-separate-from-refund", "Compensation is separate from your refund",
`A refund gives back what you paid. Compensation is an extra statutory sum for the disruption. You can be owed both, not one instead of the other.\n\nCheck yours in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Two different things", big: "Your refund and your *compensation* are separate.", body: "Getting your money back for a cancelled flight doesn't cancel the UK261/EU261 payment. If you qualify, you're owed both.", note: `Verified ${VERIFIED}.`, path: "" }]);

P(22, "22-missed-connection", "Missed a connection? The delay at the end counts",
`A short delay on the first leg that makes you miss a connection, and land 3h+ late at your final stop, can still qualify, if it's one booking.\n\nCheck yours in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "It's the final arrival", big: "The delay that counts is at your *final* destination.", body: "On a single booking, a missed connection that lands you 3+ hours late at the end can qualify, even if the first leg's delay looked minor.", note: `Verified ${VERIFIED}.`, path: "flight-delay-compensation" }]);

P(23, "23-codeshare", "Codeshare confusion: who do you claim from?",
`Booked with one airline but flown by another? You claim from the carrier that actually operated the flight, not the one on your booking.\n\nGuide in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Operating vs marketing carrier", big: "Claim from the airline that *flew* you.", body: "On codeshares and partner flights, the operating carrier is liable, the one whose crew and aircraft ran the flight, regardless of whose name sold the ticket.", note: `Verified ${VERIFIED}.`, path: "" }]);

P(24, "24-myths", "5 myths about flight compensation",
`Half of what people 'know' about flight comp is wrong, and it costs them claims. Let's clear it up.\n\nSwipe for five. Check your flight free in bio.\n\nNot legal advice · claiming direct is free`,
[
  { t: "cover", kicker: "MYTH-BUSTING", h: "5 *myths* about flight comp", sub: "The wrong beliefs that cost people claims." },
  { t: "mythlist", items: [
    ["“The refund was my compensation.”", "Separate things. You can get both."],
    ["“A cheap ticket means less.”", "No. It's fixed by distance, not fare."],
    ["“Too much time has passed.”", "Windows run in years, up to 6 in the UK."],
    ["“Weather always cancels my claim.”", "Only genuine extraordinary events do."],
    ["“I need an agency to claim.”", "Claiming direct is free."],
  ] },
  CTA(""),
]);

P(25, "25-downgraded", "Downgraded? You're owed part of your fare back",
`Put in a lower class than you paid for? You're owed a reimbursement of part of the ticket for that leg, between 30% and 75% depending on distance.\n\nGuide in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Involuntary downgrade", big: "A downgrade owes you *30-75%* of the leg back.", body: "If the airline seats you below the class you paid for, you're due a reimbursement of part of that leg's fare, scaled by flight distance.", note: `Verified ${VERIFIED}.`, path: "eu261" }]);

P(26, "26-denied-boarding", "Bumped from an overbooked flight? You're owed too",
`Denied boarding against your will because the flight was oversold? That carries the same compensation amounts as a long delay, plus care and a refund or rebooking.\n\nCheck yours in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Denied boarding", big: "Being *bumped* pays the same bands.", body: "Overbooking is within the airline's control, so denied boarding carries the €250/€400/€600 (£220/£350/£520) amounts, plus care and your choice of refund or rebooking.", note: `Verified ${VERIFIED}.`, path: "eu261" }]);

P(27, "27-cheap-ticket", "A cheap ticket doesn't mean less compensation",
`The payout is set by how far you flew, not what you paid. A £29 fare and a £290 fare in the same band are owed exactly the same.\n\nCheck your band in bio.\n\nNot legal advice · claiming direct is free`,
[{ t: "statement", lead: "Fare doesn't matter", big: "It's the *distance*, not the ticket price.", body: "UK261 and EU261 set flat amounts by distance band. A bargain fare and a premium one in the same band get the identical statutory sum.", note: `Verified ${VERIFIED}.`, path: "" }]);

P(28, "28-band-table", "Compensation by distance band",
`One table, every band, both regimes. Save it for the next time a flight falls apart.\n\nSwipe. Then check your exact flight in bio.\n\nNot legal advice · claiming direct is free`,
[
  { t: "cover", kicker: "QUICK REFERENCE", h: "Compensation by *distance band*", sub: "Arrival delayed 3+ hours, within the airline's control." },
  { t: "table", head: ["Distance", "EU261", "UK261"], rows: [["Up to 1,500 km", "€250", "£220"], ["1,500-3,500 km", "€400", "£350"], ["Over 3,500 km", "€600", "£520"]] },
  { t: "point", no: "", term: "The one catch", body: "On the over-3,500 km band, a 3-4 hour delay can be paid at half. Past four hours, it's the full amount.", ex: `Verified ${VERIFIED}.` },
  CTA("eu261"),
]);

P(29, "29-dont-pay-35", "Don't pay 35% for a letter you can send free",
`On a €600 claim, a 35% agency fee is €210. The letter itself is a page of text and a regulation number, both of which we hand you for nothing.\n\nLink in bio.\n\nNot legal advice · not a claim agency · #ad`,
[{ t: "quote", big: "Don't pay 35% for a letter you can send yourself for free.", by: "We draft it. You send it. You keep the whole payout." }]);

P(30, "30-check-60-sec", "Check your flight in 60 seconds",
`Route, date, how late you landed. That's all it takes to see if you're owed up to €600, before you spend a penny.\n\nLink in bio.\n\nNot legal advice · not a claim agency · claiming direct is free`,
[{ t: "finale", h: "Owed up to *€600*?", sub: "Check your flight in 60 seconds. Free, before you pay anyone.", chips: ["3+ hours late", "Cancelled under 14 days", "Denied boarding", "Downgraded", "Missed connection"] }]);

// ---------- rendering ----------
const em = (s) => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function topbar(post, idx) {
  const count = post.slides.length > 1 ? `<div class="count">${idx + 1} / ${post.slides.length}</div>` : "";
  return `<div class="top"><div class="mark">AmI<b>Owed</b></div>${count}</div>`;
}
const foot = (txt = URL) => `<div class="foot"><div class="url">${txt}</div><div class="hand">@amiowedcomp</div></div>`;
const tiersHTML = () => `<div class="tiers">
  <div class="tier"><div class="tband">Up to 1,500 km</div><div class="tamt">€250 <span>/ £220</span></div></div>
  <div class="tier"><div class="tband">1,500 - 3,500 km</div><div class="tamt">€400 <span>/ £350</span></div></div>
  <div class="tier hi"><div class="tband">Over 3,500 km</div><div class="tamt">€600 <span>/ £520</span></div></div>
</div>`;

function slideHTML(s, post, idx) {
  const top = topbar(post, idx);
  switch (s.t) {
    case "cover":
      return `${top}<div class="rule"></div><div class="h1">${em(s.h)}</div><div class="sub">${esc(s.sub)}</div><div class="grow"></div>${foot()}`;
    case "point":
      return `${top}<div class="grow"></div>${s.no ? `<div class="bignum">${s.no}</div>` : ""}<div class="term">${esc(s.term)}</div><div class="body">${esc(s.body)}</div>${s.ex ? `<div class="ex">${esc(s.ex)}</div>` : ""}<div class="grow"></div>${foot()}`;
    case "tiers":
      return `${top}${s.label ? `<div class="label">${esc(s.label)}</div>` : ""}${tiersHTML()}${s.note ? `<div class="note">${esc(s.note)}</div>` : ""}<div class="grow"></div>${foot()}`;
    case "amount": {
      const rows = s.rows.map(([l, v]) => `<div class="frow"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join("");
      return `${top}<div class="grow"></div><div class="amtunit">${esc(s.unit)}</div><div class="amtbig">${esc(s.big)}</div><div class="amtlead">${esc(s.lead)}</div><div class="frows">${rows}</div><div class="note">${esc(s.note)}</div><div class="grow"></div>${foot(URL + (s.path ? "/" + s.path : ""))}`;
    }
    case "statement":
      return `${top}<div class="grow"></div><div class="kv">${esc(s.lead)}</div><div class="stmt">${em(s.big)}</div><div class="body">${esc(s.body)}</div>${s.note ? `<div class="note">${esc(s.note)}</div>` : ""}<div class="grow"></div>${foot(URL + (s.path ? "/" + s.path : ""))}`;
    case "list": {
      const items = s.items.map(i => `<div class="item"><span class="tick">✓</span>${esc(i)}</div>`).join("");
      return `${top}${s.label ? `<div class="label">${esc(s.label)}</div>` : ""}<div class="list">${items}</div><div class="grow"></div>${foot()}`;
    }
    case "twocol": {
      const col = (lbl, items, bad) => `<div class="colbox ${bad ? "bad" : "good"}"><div class="collbl">${esc(lbl)}</div>${items.map(i => `<div class="colitem"><span>${bad ? "✕" : "✓"}</span>${esc(i)}</div>`).join("")}</div>`;
      return `${top}${s.lead ? `<div class="kv">${esc(s.lead)}</div>` : ""}<div class="cols">${col(s.label, s.items, true)}${col(s.label2, s.items2, false)}</div><div class="grow"></div>${foot(URL + (s.path ? "/" + s.path : ""))}`;
    }
    case "table": {
      const head = `<div class="trow th">${s.head.map(h => `<span>${esc(h)}</span>`).join("")}</div>`;
      const body = s.rows.map(r => `<div class="trow">${r.map((c, i) => i === 0 ? `<span class="tc0">${esc(c)}</span>` : `<span>${esc(c)}</span>`).join("")}</div>`).join("");
      return `${top}<div class="table">${head}${body}</div><div class="note">Arrival delayed 3+ hours, within the airline's control.</div><div class="grow"></div>${foot(URL + (s.path ? "/" + s.path : ""))}`;
    }
    case "mythlist": {
      const items = s.items.map(([m, t]) => `<div class="myth"><div class="mclaim"><span>✕</span>${esc(m)}</div><div class="mtruth">${esc(t)}</div></div>`).join("");
      return `${top}<div class="myths">${items}</div><div class="grow"></div>${foot()}`;
    }
    case "quote":
      return `${top}<div class="grow"></div><div class="qmark">"</div><div class="quote">${esc(s.big)}</div><div class="qby">${esc(s.by)}</div><div class="grow"></div>${foot()}`;
    case "finale": {
      const chips = s.chips.map(c => `<span class="chip">${esc(c)}</span>`).join("");
      return `${top}<div class="grow"></div><div class="h1">${em(s.h)}</div><div class="sub">${esc(s.sub)}</div><div class="chips">${chips}</div><div class="grow"></div>${foot()}`;
    }
    case "cta":
      return `${top}<div class="grow"></div><div class="ctah">Check your flight<br>in 60 seconds</div><div class="ctaurl">${URL}${s.path ? "/" + s.path : ""}</div><div class="ctanote">Free. Claiming direct is free. Agency links may earn us a commission. #ad</div><div class="grow"></div>`;
  }
  return top;
}

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
.slide{width:1080px;height:1350px;background:${BG};color:${INK};position:relative;
  font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:84px 92px 74px;
  display:flex;flex-direction:column;overflow:hidden}
.slide::before{content:"";position:absolute;top:0;left:0;right:0;height:10px;background:${SKY}}
.slide>*{position:relative;z-index:2}
.grow{flex:1}
.top{display:flex;align-items:baseline;justify-content:space-between}
.mark{font-size:40px;font-weight:800;letter-spacing:-.02em;color:${INK}}
.mark b{color:${SKY};font-weight:800}
.count{font-size:24px;font-weight:700;color:${SUB};letter-spacing:.08em}
.rule{height:5px;width:116px;background:${SKY};border-radius:3px;margin:30px 0 0}
.h1{margin-top:44px;font-size:80px;line-height:1.05;font-weight:800;letter-spacing:-.03em;color:${INK}}
.h1 em{color:${SKY};font-style:normal}
.sub{margin-top:30px;font-size:37px;line-height:1.4;color:${SUB};max-width:880px}
.label{margin-top:8px;font-size:23px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${SUB}}
.kv{font-size:27px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:${SKY}}
.bignum{font-size:120px;font-weight:800;color:${SKY};line-height:.9;letter-spacing:-.04em}
.term{margin-top:24px;font-size:56px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.stmt{margin-top:18px;font-size:68px;font-weight:800;letter-spacing:-.025em;line-height:1.1}
.stmt em{color:${SKY};font-style:normal}
.body{margin-top:26px;font-size:37px;line-height:1.4;color:${SUB}}
.ex{margin-top:28px;display:inline-block;align-self:flex-start;font-size:27px;font-weight:700;color:${SKY};
  background:#e6f0f7;border-radius:100px;padding:12px 26px}
.amtunit{font-size:34px;font-weight:700;color:${SUB}}
.amtbig{font-size:220px;font-weight:800;color:${MONEY};line-height:.95;letter-spacing:-.04em;margin-top:4px}
.amtlead{margin-top:20px;font-size:44px;font-weight:700;color:${INK};line-height:1.15}
.frows{margin-top:32px;display:flex;flex-direction:column}
.frow{display:flex;align-items:center;justify-content:space-between;gap:24px;
  padding:26px 0;border-bottom:1px solid ${LINE};font-size:36px}
.frow span{color:${SUB}}
.frow b{color:${INK};font-weight:800}
.tiers{margin-top:40px;display:flex;flex-direction:column;gap:22px}
.tier{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid ${LINE};
  border-radius:20px;padding:36px 40px;box-shadow:0 2px 10px rgba(15,23,42,.04)}
.tier.hi{border-color:${MONEY};box-shadow:0 6px 22px rgba(4,120,87,.14)}
.tband{font-size:36px;font-weight:700;color:${INK}}
.tamt{font-size:58px;font-weight:800;color:${MONEY};letter-spacing:-.02em}
.tamt span{font-size:34px;color:${SUB};font-weight:700}
.note{margin-top:34px;font-size:29px;line-height:1.4;color:${SUB}}
.list{margin-top:30px;display:flex;flex-direction:column;gap:26px}
.item{display:flex;align-items:flex-start;gap:22px;font-size:38px;font-weight:600;line-height:1.25;color:${INK}}
.tick{flex:0 0 auto;width:46px;height:46px;border-radius:50%;background:#dff2ea;
  display:flex;align-items:center;justify-content:center;color:${MONEY};font-size:26px;font-weight:900}
.cols{margin-top:34px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
.colbox{background:#fff;border:1px solid ${LINE};border-radius:20px;padding:32px 30px}
.colbox.good{border-top:6px solid ${MONEY}}
.colbox.bad{border-top:6px solid #b91c1c}
.collbl{font-size:25px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${SUB};margin-bottom:22px}
.colitem{display:flex;align-items:flex-start;gap:14px;font-size:33px;font-weight:600;line-height:1.3;margin-bottom:20px;color:${INK}}
.colitem span{font-weight:900}
.bad .colitem span{color:#b91c1c}
.good .colitem span{color:${MONEY}}
.table{margin-top:24px;display:flex;flex-direction:column}
.trow{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:16px;padding:30px 4px;
  border-bottom:1px solid ${LINE};font-size:40px;align-items:center}
.trow .tc0{font-weight:700;color:${INK}}
.trow span:not(.tc0){color:${MONEY};font-weight:800}
.trow.th span{font-size:24px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:${SUB}}
.myths{margin-top:20px;display:flex;flex-direction:column;gap:22px}
.myth{background:#fff;border:1px solid ${LINE};border-radius:18px;padding:26px 30px}
.mclaim{display:flex;align-items:flex-start;gap:14px;font-size:34px;font-weight:700;color:${INK};line-height:1.25}
.mclaim span{color:#b91c1c;font-weight:900}
.mtruth{margin-top:12px;padding-left:38px;font-size:30px;color:${MONEY};font-weight:700;line-height:1.3}
.qmark{font-size:150px;line-height:.5;color:${SKY};height:70px;font-weight:800}
.quote{margin-top:24px;font-size:62px;font-weight:800;line-height:1.18;letter-spacing:-.02em;color:${INK}}
.qby{margin-top:36px;font-size:34px;color:${SUB};font-weight:600;line-height:1.35}
.chips{margin-top:40px;display:flex;flex-wrap:wrap;gap:16px}
.chip{font-size:28px;font-weight:700;color:${SKY_D};background:#e6f0f7;border-radius:100px;padding:13px 26px}
.ctah{font-size:78px;font-weight:800;line-height:1.08;letter-spacing:-.03em;color:${INK}}
.ctaurl{margin-top:34px;font-size:46px;font-weight:800;color:${SKY}}
.ctanote{margin-top:28px;font-size:27px;color:${SUB}}
.foot{border-top:1px solid ${LINE};padding-top:30px;margin-top:10px;display:flex;align-items:center;justify-content:space-between}
.url{font-size:31px;font-weight:800;color:${INK}}
.hand{font-size:28px;font-weight:700;color:${SUB}}
`;

let html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>`;
const index = [];
for (const post of posts) {
  post.slides.forEach((s, i) => {
    const id = `p${post.n}s${i + 1}`;
    html += `<div class="slide" id="${id}">${slideHTML(s, post, i)}</div>`;
    index.push({ id, folder: post.folder, file: `slide-${i + 1}.png` });
  });
}
html += `</body></html>`;

const dir = "C:/Users/sncka/OneDrive/Bureaublad/Projecten/flightcomp/social";
writeFileSync(dir + "/_all.html", html);

let cap = "# AmIOwed — captions (30 posts)\n\n";
for (const p of posts) cap += `## ${p.n}. ${p.title}\n\n${p.caption}\n\n---\n\n`;
writeFileSync(dir + "/CAPTIONS.md", cap);

const pw = await import("file:///C:/Users/sncka/OneDrive/Bureaublad/Projecten/dealradar/railway/node_modules/playwright-core/index.js");
const chromium = pw.chromium || pw.default.chromium;
const b = await chromium.launch({ channel: "chrome" });
const page = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
await page.goto("file:///" + dir + "/_all.html");
await page.waitForTimeout(500);
rmSync(dir + "/posts", { recursive: true, force: true });
for (const it of index) {
  mkdirSync(`${dir}/posts/${it.folder}`, { recursive: true });
  await page.locator("#" + it.id).screenshot({ path: `${dir}/posts/${it.folder}/${it.file}` });
}
await b.close();
console.log(`rendered ${index.length} slides across ${posts.length} posts`);
