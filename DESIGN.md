---
name: AmIOwed
description: Independent UK261 and EU261 flight compensation checker in the Wayfind theme, public signage set as a page, a verdict and the free route first.
colors:
  paper: "oklch(95.5% 0.006 250)"
  paper-2: "oklch(91% 0.009 250)"
  paper-3: "oklch(99.5% 0.005 250)"
  ink: "oklch(16% 0.014 262)"
  ink-2: "oklch(29% 0.014 262)"
  muted: "oklch(47% 0.016 260)"
  rule: "oklch(80% 0.011 250)"
  ink-rule: "oklch(34% 0.014 262)"
  on-ink: "oklch(95.5% 0.006 250)"
  on-ink-muted: "oklch(78% 0.012 250)"
  accent: "oklch(51% 0.22 264)"
  accent-hover: "oklch(43% 0.2 264)"
  accent-2: "oklch(81% 0.16 82)"
  accent-ink: "oklch(99.5% 0.003 250)"
  focus: "oklch(51% 0.22 264)"
typography:
  family: "Chivo Mono (next/font/google, self-hosted), fallback ui-monospace, monospace"
  weights: [400, 500, 800]
  display:
    fontWeight: 800
    letterSpacing: "-0.03em"
    lineHeight: 0.98
  homepage-h1: "min(clamp(2rem, 2.6vw + 0.75rem, 3.25rem), 4.75rem), line-height 1.02"
  figure: "clamp(2.75rem, 5vw + 1rem, 4.75rem), 800, amber on ink"
  body:
    fontWeight: 400
    lineHeight: 1.55
    fontVariantNumeric: tabular-nums
  label:
    fontWeight: 500
    textTransform: none
    letterSpacing: 0
rounded:
  all: "0"
  pill: "999px (badges only)"
rules:
  hair: "1px"
  bar: "2px"
spacing:
  scale: "2, 4, 8, 12, 16, 24, 40, 64, 96px (--space-3xs to --space-3xl)"
  container: "1240px, gutter 48px / 24px under 60rem / 16px under 40rem"
  tap: "44px"
---

# Design System: AmIOwed (Wayfind)

## Overview

**North star: the departure board.** AmIOwed reads like airport signage: cool grey paper, blue-black ink, one monospace face cut to the fixed cell of a departure board, square 2px ink borders, ink plates that hold a sign, cobalt for what is live and amber for figures. A visitor states their flight; the page answers like a board row (the flight, the delay, what you are owed) and then says plainly what to do next. Light only (`color-scheme: light`). No imagery, no gradients, no texture.

The system lives in code, and this file is derived from it:

- `app/_wayfind/tokens.css`: every colour, the face, rules, spacing and container on `:root`; the homepage type scale on `.wf`.
- `app/_wayfind/site.css`: loaded in `app/layout.jsx` after `globals.css`. It remaps the Tailwind palette the pages and shared components use onto Wayfind, so inner pages restyle without per-page edits, and styles the nav, footer, buttons and verdicts.
- `app/_wayfind/home.css`: homepage sections only; Hallmark's base resets are scoped to `.wf` so inner pages keep their spacing.
- `app/_wayfind/Nav.jsx`: the nav (client component for the active state and the mobile menu).
- `public/embed/eu261.html`: the partner widget, self-contained, same tokens as hex values and its own copy of the font.

## Colours

Paper and ink carry everything; two signals, each with one job.

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | oklch(95.5% 0.006 250) | page background |
| `--color-paper-2` | oklch(91% 0.009 250) | footer band, quiet fills (`bg-slate-100`, `bg-sky-50`) |
| `--color-paper-3` | oklch(99.5% 0.005 250) | cards, inputs (`bg-white`) |
| `--color-ink` | oklch(16% 0.014 262) | text, 2px borders, ink plates and the homepage band |
| `--color-ink-2` | oklch(29% 0.014 262) | secondary text (`text-slate-700`), fields on ink |
| `--color-muted` | oklch(47% 0.016 260) | helper text, captions, footer heads |
| `--color-rule` | oklch(80% 0.011 250) | hairlines between table rows and list rows |
| `--color-ink-rule` | oklch(34% 0.014 262) | hairlines on ink |
| `--color-on-ink` / `--color-on-ink-muted` | 95.5% / 78% | text on ink plates |
| `--color-accent` (cobalt) | oklch(51% 0.22 264) | the primary action (`bg-brand`), links, focus ring, current nav item |
| `--color-accent-2` (amber) | oklch(81% 0.16 82) | figures on ink; as a fill under ink text for highlights, warnings and "cannot confirm" |

**Tailwind remap (site.css).** `slate-50/100` to paper, `white` to paper-3, `slate-200/300` to ink (borders), `slate-500/600` to muted, `slate-700` to ink-2, `slate-800/900` to ink, `sky-600/700` and `brand` to cobalt, `sky-800` to cobalt hover, `amber-50/100` to amber, `amber-200/900` to ink. Row dividers (`divide-slate-200`, `tr.border-slate-200`, `border-b`/`border-t` slate-200) stay `--color-rule`.

**Named rules**
- **One action colour.** Cobalt is the only colour that means "click". Amber never fills a button.
- **Amber is for figures.** Amber text only on ink; on paper amber is a fill with ink text on it.
- **Three verdict looks, no fourth.** Owed: an ink plate (`.bg-emerald-50` remapped) with the amount in amber 800. Cannot confirm: an amber fill with ink text. Not eligible: a paper-3 card with a 2px ink border. Never red.

## Typography

One family, Chivo Mono (SIL Open Font License 1.1), self-hosted through `next/font/google` on `<html>` as `--font-chivo`; `--font-sans` and `--font-mono` both point at it, so every Tailwind utility uses it. Three weights only: 400 body, 500 labels/nav/table heads, 800 headings, buttons and figures (`--font-weight-semibold` and `--font-weight-bold` both map to 800). `font-synthesis: none`, `tabular-nums` on the body.

- Headings: 800, tracking -0.03em, `text-wrap: balance`. Inner pages keep their Tailwind sizes (`text-3xl`/`sm:text-4xl` h1, `text-xl` h2); the homepage uses the `.wf` scale (h1 capped at 3.25rem, section heads `clamp(1.75rem, 2vw + 1rem, 2.75rem)`).
- Figures: the money amount in a verdict is 800 at up to 3.25rem; the homepage sign ("1 in 58") is display size in amber on ink.
- Labels, table heads, nav and footer heads: a step smaller, weight 500, sentence case, untracked. `.uppercase` is neutralised site-wide (no tracked capitals).

## Layout

- Container 1240px with 48px gutters (24px under 60rem, 16px under 40rem); inner pages keep their reading columns (`max-w-3xl`).
- Nav: one 64px bar, wordmark left, the five destinations right (Check, By airline, UK261, EU261, Flight status), a 2px ink rule beneath. Under 48rem: wordmark, a cobalt "Check" button and a "Menu" disclosure; the menu closes on route change; the current page carries `aria-current` and a cobalt underline.
- Footer: index columns on paper-2 under a 2px ink rule: wordmark, then Claim, About, Elsewhere, then the legal line.
- Homepage: a two-column hero (head left, board right), the route calculator disclosure, one ink band (the CAA figure as a sign, then the airline board), the three rule signs, the footer.

## Surfaces and shapes

- Radius 0 everywhere (`--radius-sm` to `--radius-2xl` are 0); `rounded-full` stays only on small badges.
- Borders are the depth: `.border` is 2px; no shadows on cards, buttons or verdicts; no gradients, glass or blur.
- The plate: a square field of ink holding one instruction and its figures. Used for the homepage board, the owed verdict, the airline board band and the MCP install command.

## Components

- **Buttons:** square, Chivo Mono 800. Primary is cobalt with near-white text (`bg-brand`, `bg-sky-700`), hover a darker cobalt, active ink. Secondary is transparent with a 2px ink border. Minimum 44px tall (52px in the homepage board).
- **Links:** cobalt (`text-sky-700`), underline on hover; on ink they are on-ink text underlined, amber on hover. Link labels never end in an arrow glyph.
- **Inputs:** square, 2px ink border on paper-3; inside the board, ink-2 fields with a muted 2px border and the typed value in amber 800.
- **The board (signature):** the homepage checker sits on an ink plate with the real UK261/EU261 distance bands under it as a fare table (`lib/rules.js`). A check result appears in the same plate.
- **Verdict:** `role="status"`, `aria-live="polite"`; the three looks above. Under an owed verdict, the free self-claim route comes first and the agency route second.
- **Airline board:** each airline a row with its CAA 2025 "3h+ late" and "cancelled" percentages in amber (from `data/delay-stats-2025.json`, as on the statistics page) and its delay/cancellation guides; "not in the CAA 2025 table" where there is no row.
- **FAQ disclosure:** bordered container, rule-coloured dividers, 800 summaries.
- **Embed widget:** paper card, square ink-bordered selects, owed result as an ink plate with the amount in amber, "no fixed compensation" as an amber fill, cobalt call to action; works on a white host page.

## Motion

Departure-board stiff: colour changes only, in `steps(1)` over 120ms; no reveals, no hover lifts. A `prefers-reduced-motion: reduce` block cancels transitions and animations.

## Product and copy rules (non-visual, binding)

- The free do-it-yourself route (claim letter, ADR, CAA) is always shown before the paid agency route; affiliate links carry `rel="sponsored nofollow"`.
- Never disparage claim agencies. Describe the fee neutrally ("typically 15–35% of the payout") and what it buys.
- Amounts are conditional on the cause being within the airline's control and carry the verified date (`VERIFIED` in `lib/rules.js`); never an unqualified promise of payout.
- Only real figures with a source on the site (the regulation, the CAA data). No invented metrics, testimonials or logos, no AI or stock imagery.
- No em dashes in user-visible copy (use a comma, colon, full stop or parentheses); en dashes stay in numeric ranges. No arrow glyphs in link labels, no middle-dot-joined meta strings.

## Do's and don'ts

- **Do** use the tokens (`var(--color-*)`) or the remapped Tailwind names; never a hex value in a component (the widget is the one self-contained exception).
- **Do** keep a visible 2px cobalt focus outline (on-ink on ink plates) and 44px touch targets.
- **Do** keep text in ink, ink-2 and muted; colour describes action (cobalt) and figures (amber), nothing else.
- **Don't** add a second family, a fourth weight, rounded corners, shadows, gradients or a third bright colour.
- **Don't** use red for "not eligible", or amber text on paper.
- **Don't** add dark mode without a decision; the root is `color-scheme: light`.
