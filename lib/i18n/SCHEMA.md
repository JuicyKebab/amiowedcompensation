# Market file schema (lib/i18n/<lang>.js)

`export default { ... }` with exactly these keys. All user-facing text in the market language.
Plain strings only (no HTML, no markdown). No em dashes. Amounts are always €250 / €400 / €600.

```
lang: "de",                 // folder name
hreflang: "de-DE",
country: "Germany",         // English name
slugs: { extraordinary: "...", letter: "..." },   // lowercase ascii, hyphens, local-language keywords
ui: {
  onThisPage, writtenBy, lastUpdated, amountsChecked, generalInfo,   // labels
  checkTitle, checkText, checkButton,       // CTA box to the (English) calculator
  letterLink,                               // link text to the letter page
  extraordinaryLink,                        // link text to the extraordinary page
  englishVersion,                           // "English version" link text
  sources,                                  // heading for sources list
  faqTitle,                                 // FAQ heading
  copyLetter                                // button label
},
pillar: Page,
extraordinary: Page,
letter: Page & { template: string },        // template = full letter text with [PLACEHOLDERS], \n for new lines
sources: [{ label, url }],                  // official sources you used (regulator, NEB, ADR body, laws)
```

`Page`:
```
{
  title,              // <= 60 chars, local main keyword first
  metaDescription,    // <= 155 chars
  h1,
  lead,               // 2-4 sentences
  sections: [ { id, h2, paras: [string], list?: [string], table?: { head: [string], rows: [[string]] } } ],
  faqs: [ { q, a } ] // 3-6
}
```
