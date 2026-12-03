---
name: AmIOwed
description: Independent UK261 and EU261 flight compensation checker, a calm utilitarian tool that gives a verdict and the free route first.
colors:
  brand: "#0369a1"
  brand-hover: "#075985"
  brand-hover-border: "#0284c7"
  brand-tint: "#f0f9ff"
  brand-tint-border: "#bae6fd"
  brand-ink: "#0c4a6e"
  page: "#f8fafc"
  surface: "#ffffff"
  surface-muted: "#f1f5f9"
  border: "#e2e8f0"
  border-strong: "#cbd5e1"
  text: "#0f172a"
  text-strong: "#1e293b"
  text-body: "#334155"
  text-muted: "#475569"
  text-faint: "#64748b"
  success-bg: "#ecfdf5"
  success-border: "#a7f3d0"
  success-label: "#047857"
  success-amount: "#065f46"
  success-ink: "#064e3b"
  caution-bg: "#fffbeb"
  caution-border: "#fde68a"
  caution-mark: "#fef3c7"
  caution-ink: "#78350f"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "normal"
  headline:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.025em"
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "20px"
  xl: "32px"
  tap: "44px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-body}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "20px"
  verdict-owed:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success-ink}"
    rounded: "{rounded.xl}"
    padding: "20px"
  verdict-unknown:
    backgroundColor: "{colors.caution-bg}"
    textColor: "{colors.caution-ink}"
    rounded: "{rounded.xl}"
    padding: "20px"
  nav-link:
    textColor: "{colors.text-muted}"
    height: "44px"
    padding: "0 8px"
---

# Design System: AmIOwed

## Overview

**Creative North Star: "The Counter Clerk's Form"**

AmIOwed behaves like a clear, honest form at an information desk: you state what happened, it gives a verdict, and it tells you plainly what to do next. The interface is utilitarian and light-only (`color-scheme: light`). It uses a pale slate page, white working surfaces, one sky-blue action color, and traffic-light-style semantic tints for the three verdict outcomes. There is no imagery, no gradient, no shadow system, and no custom typeface; trust comes from legibility and restraint.

Density is moderate. Content sits in narrow reading columns (mostly `max-w-3xl`), with a wider `max-w-5xl` frame for header and footer. Pages are long-form guides and calculators, so rhythm is generous vertical stacking with consistent small gaps rather than dense dashboards.

The system is built on stock Tailwind palette and radius values with a single custom token (`--color-brand`, `#0369a1`). Anything in this file is derived from that shipped usage.

**Key Characteristics:**
- One accent (brand blue) for actions, links and the wordmark; everything else is slate neutral.
- Outcome color is semantic: emerald means owed, amber means cannot confirm, plain white/slate means not eligible.
- Flat, border-defined surfaces; depth comes from borders and tint, not shadow.
- 44px minimum touch height on links and nav; visible sky-700 focus outlines everywhere.
- The free DIY route is always presented before the paid agency route.

## Colors

A cool slate neutral field with one saturated sky-blue accent and two semantic tint families (emerald, amber).

### Primary
- **Brand Sky** (`#0369a1`, token `--color-brand`, equal to Tailwind sky-700): wordmark, text links, filled primary buttons, and the focus outline. The only custom-defined color.
- **Brand Sky Deep** (`#075985`, sky-800): hover fill on every primary button.
- **Brand Sky Edge** (`#0284c7`, sky-600): border color on hover for outlined buttons and link chips.
- **Brand Mist** (`#f0f9ff` with border `#bae6fd`, ink `#0c4a6e`): informational callouts (sky-50, sky-200, sky-900).

### Neutral
- **Page Slate** (`#f8fafc`): body background (slate-50).
- **Surface White** (`#ffffff`): header, footer, cards, inputs.
- **Wash Slate** (`#f1f5f9`): quiet secondary fills (slate-100).
- **Hairline** (`#e2e8f0`): card and header/footer borders, FAQ dividers (slate-200).
- **Input Edge** (`#cbd5e1`): form control and secondary button borders (slate-300).
- **Ink** (`#0f172a`) for headings and body root; **Ink Strong** (`#1e293b`) and **Ink Body** (`#334155`) for paragraph tiers; **Ink Muted** (`#475569`) for nav, helper text and footer; **Ink Faint** (`#64748b`) for small uppercase labels and placeholders.

### Semantic
- **Owed Emerald**: panel `#ecfdf5`, border `#a7f3d0`, eyebrow `#047857`, amount `#065f46`, supporting text `#064e3b` (emerald-50/200/700/800/900). Used only on the positive verdict.
- **Caution Amber**: panel `#fffbeb`, border `#fde68a`, text `#78350f` (amber-50/200/900); highlight mark `#fef3c7` (amber-100) on inline emphasized terms. Used for unconfirmed eligibility, form errors, and key-term highlights.

### Named Rules
**The One Action Color Rule.** Brand Sky is the only color that signals "click". Emerald and amber describe outcomes and never appear on buttons.

**The Verdict Palette Rule.** A verdict is exactly one of three looks: emerald panel (owed), amber panel (cannot confirm), white bordered card (not eligible or incomplete). Do not invent a fourth, and never use red for ineligibility.

## Typography

**Display, Body and Label Font:** the system UI stack `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (set on `body` in `app/globals.css`). No webfont is loaded.

**Character:** neutral, platform-native, quick to render. Hierarchy is made entirely with size and weight (700, 600, 500) rather than family changes.

### Hierarchy
- **Display** (700, 2.25rem at base, 3rem on the largest hero; `sm:text-4xl`/`sm:text-5xl`): page H1. Tight leading is assumed, exact line-height is Tailwind default for the size.
- **Verdict Figure** (700, 2.25rem, tabular numerals): the compensation amount in the emerald panel.
- **Headline** (600, 1.25rem to 1.5rem): section H2s such as "Know the rules".
- **Title** (600, 1rem to 1.125rem): card headings, FAQ questions, route titles.
- **Body** (400, 1rem, default line-height): paragraphs in `text-slate-700` or `text-slate-800`.
- **Small** (400 to 500, 0.875rem): helper text, nav links, form labels, button text in compact contexts. This is the most used size.
- **Label** (600, 0.875rem, `tracking-wide`, uppercase): verdict eyebrows like "You may be owed", "Likely not eligible".
- Wordmark: 700, 1.125rem, `tracking-tight`, Brand Sky.

### Named Rules
**The Weight Ladder Rule.** Use 700 for the page title, wordmark and verdict figure; 600 for headings and emphasis; 500 for labels, nav and buttons; 400 for prose. Do not add other weights.

## Layout

Single-column reading flow centered in a container. Page content uses `max-w-3xl` (about 768px); the header and footer frame uses `max-w-5xl` (about 1024px) with 16px side padding. The body is a flex column with `min-h-dvh`, the main region takes the remaining height and the footer is separated by a 64px top margin.

Spacing follows the Tailwind 4px scale; recurring values are 8px, 12px, 16px, 20px (card padding), and 24px to 32px between sections. Grids are simple: two columns from the `sm` breakpoint (`sm:grid-cols-2`) for form fields and the claim-route pair, three from `lg` for index-style lists. Mobile is the base; the hero heading steps up at `sm`. Form fields wrap to a single column below `sm`.

Touch targets: links and nav items use `min-h-11` (44px) with `px-2` hit padding. Smooth scrolling is enabled only under `prefers-reduced-motion: no-preference`. A visually hidden "Skip to main content" link becomes visible on focus.

## Elevation & Depth

Flat by design. Depth is expressed with borders and tonal layering: white surfaces with a 1px slate-200 border sit on the slate-50 page. The only shadow in the codebase is a bare `shadow` on the focused skip link. There are no hover lifts, no blur, no backdrop effects.

### Named Rules
**The Border-Not-Shadow Rule.** Separate surfaces with a 1px hairline and a tint change. Do not add box-shadows to cards, buttons, or the verdict panel.

## Shapes

Softly rounded rectangles, never pills for actions. Controls and buttons use 6px (`rounded-md`); small cards and route tiles use 8px (`rounded-lg`); primary cards, FAQ container and verdict panels use 12px (`rounded-xl`). `rounded-full` appears only on tiny decorative or badge elements. Inline highlights use the default 4px `rounded` on a `bg-amber-100` mark. Borders are always 1px; hover on outlined elements shifts the border to sky-600 rather than adding fill.

## Components

### Buttons
- **Shape:** gently rounded (6px).
- **Primary:** Brand Sky fill, white text, weight 500, padding 8px 16px (`px-4 py-2`; the calculator submit is `py-2.5` and full width). Hover fills to Brand Sky Deep. Class usage is split between `bg-brand` and `bg-sky-700`; both resolve to the same `#0369a1`.
- **Secondary:** white or transparent fill, 1px Input Edge border, `text-slate-700`, weight 500; hover changes the border to Brand Sky Edge.
- **Link-chip:** white fill, 1px Hairline border, 8px to 16px padding, hover border sky-600, used for navigation lists such as "UK261 explained".
- **Focus:** 2px sky-700 outline with 2px offset (`focus-visible`), shared via `focusRing` in `components/ui.js`. Disabled primary uses 60% opacity.

### Cards / Containers
- **Corner Style:** 12px for main cards and the FAQ block, 8px for nested route tiles.
- **Background:** white on the slate-50 page.
- **Border:** 1px Hairline. FAQ rows are separated by `divide-y` slate-200.
- **Internal Padding:** 20px (`p-5`) for panels and FAQ rows; 16px (`p-4`) for nested tiles.

### Inputs / Fields
- **Style:** 1px Input Edge border, 6px radius, `px-3 py-2`, base 16px text, placeholder slate-500, full width. One shared class (`field` in `components/ui.js`) serves both inputs and selects.
- **Labels:** small (14px) block labels with a 500-weight slate-700 caption above the control; helper text below in slate-600.
- **Focus:** the shared 2px sky-700 outline.
- **Error:** inline amber alert (`role="alert"`) in a 6px-radius `bg-amber-50` box with amber-900 text; invalid fields set `aria-invalid`.

### Navigation
- **Style:** white header with a bottom hairline; wordmark left in Brand Sky bold, text links right in 14px weight 500 slate-600. Hover turns links sky-700. Links wrap on narrow screens (`flex-wrap`) rather than collapsing into a menu. The footer reuses the same link style in a wrapping row on white with a top hairline.

### Verdict Panel (signature)
Result region announced with `role="status"` and `aria-live="polite"`. Three states, all 12px radius, 20px padding, 24px top margin: emerald panel with an uppercase eyebrow, a large tabular amount and supporting copy; amber panel for unconfirmable eligibility; white bordered card for not eligible. Below an emerald verdict, a two-up grid presents the free self-claim route first and the agency route second, each as a white 8px-radius tile.

### Disclosure (FAQ)
Native `<details>` rows inside one bordered white container; semibold question with hidden marker, slate-700 answer, first row open by default.

## Do's and Don'ts

### Do:
- **Do** use Brand Sky (`#0369a1`) for every clickable primary affordance and its deep hover (`#075985`).
- **Do** keep the 2px sky-700 focus outline with 2px offset on every interactive element, via the shared `focusRing` and `field` classes.
- **Do** give links and nav at least 44px height (`min-h-11`).
- **Do** keep text in the slate ramp and use the verdict palette (emerald, amber, white) only for outcomes.
- **Do** separate surfaces with 1px slate-200 borders on white over the slate-50 page.
- **Do** show tabular numerals for money figures.
- **Do** place the free claim route before the paid agency route, and mark affiliate links `rel="sponsored nofollow"`.

### Don't:
- **Don't** add shadows, gradients, blur, or hover lifts; the system is flat.
- **Don't** use red or alarm styling for "not eligible"; it is a neutral white card.
- **Don't** introduce a second action color or a webfont.
- **Don't** add dark mode without a decision; the root is locked to `color-scheme: light`.
- **Don't** hardcode hex values in components; use the Tailwind palette names or `brand`.
- **Don't** fall back to unqualified promises of payout; amounts are conditional on airline control and carry a verified date.
