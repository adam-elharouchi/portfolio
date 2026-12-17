# Brand — Adam El Harouchi

The decisions behind the site. Every visual choice below traces back to something here.

---

## 1. Brand Core

**Positioning**
For finance and analytics teams hiring early-career analysts, Adam El Harouchi is the analyst
who ships the tool as well as the analysis — unlike candidates whose work ends at the deck.

**Promise**
Every project comes with the method, the measured result, and the limits.

**Personality** (each with its guardrail)

| Trait | Not |
|---|---|
| **Precise** | not pedantic |
| **Candid** | not blunt |
| **Resourceful** | not scrappy |

**Proof points** — all real, all verifiable on the site

1. **AnalytIQ** is in use at Hult: 4 professors, 5 classes, 41 registered users, 83 exercises generated.
2. **Brunk Industries**: 3 expansion proposals with $500K+ projected impact, all approved; 7% manufacturing cost improvement.
3. **Blue Green**: 800+ assets migrated to AWS in 2.5 months with zero errors; 30+ dashboards for Fiserv, Clover and Fidelity.

**Primary action**
Download the right resume — Finance or Analytics. Everything else on the page exists to make
that download feel justified.

**Personality sliders**

```
Classic    ─────●──────  Modern
Serious    ─●──────────  Playful
Premium    ──●─────────  Accessible
Minimal    ──────●─────  Expressive
Warm       ──────●─────  Technical
```

Classic and modern sit together on purpose: the page is built as a working paper — numbered
schedules, a figure column, numbered footnotes — set in a contemporary serif. The form is old
and the execution is not.

---

## 2. Verbal identity

**Tagline** — *Analysis that ships.*
**Headline** — *The analysis, and the thing that runs it.*

**Voice rules**

1. **Lead with the number, not the adjective.**
   ✅ "87.8% fraud recall at 6.4% precision."
   ❌ "Strong results in fraud detection."

2. **Name the limit in the same breath as the result.**
   ✅ "R² 0.13 — a weak model, and here's the data that would fix it."
   ❌ "Explored the drivers of listing price."

3. **First person, past tense, about things that actually happened.**
   ✅ "I built the OPS score and leadership approved it."
   ❌ "Passionate about data-driven decision making."

**Hero formula** — headline states the outcome, subhead states how, CTA is a verb plus the value.

**Banned**: unlock · elevate · seamless · cutting-edge · revolutionize · passionate about ·
in today's fast-paced world · any sentence that would sit unchanged on someone else's site.

---

## 3. Visual system

Rebuilt December 2026 on the **Almanac** register. The strategy above did not change; the
material did.

### The form: a reference book, not a brochure

The page is a printed document. A slate stock carries the page; a pale **sheet** is laid on it
and the work is set on the sheet, the way an almanac prints a table. One register of seventeen
rows in two groups, every figure right-aligned in mono, every caveat a numbered footnote
beneath. Authority comes from rules and numerals, never from colour or ornament.

### Colour — cool slate, one signal

**Light only, and never white or cream.** OKLCH throughout, every neutral tinted toward hue 245
so nothing is dead grey.

| Token | Value | Job |
|---|---|---|
| `--color-paper` | `oklch(84% 0.012 245)` | the page's ground |
| `--color-paper-2` | `oklch(81% 0.012 245)` | a band, a hovered row |
| `--color-sheet` | `oklch(93.5% 0.008 245)` | the printed sheet the work sits on |
| `--color-ink` | `oklch(16% 0.020 245)` | text, and the two ink bands |
| `--color-ink-2` | `oklch(24% 0.018 245)` | running prose |
| `--color-muted` | `oklch(38% 0.016 245)` | labels, captions, table heads |
| `--color-rule` | `oklch(73% 0.013 240)` | hairlines between rows |
| `--color-rule-2` | `oklch(32% 0.018 240)` | the one firm rule under a head |
| `--color-accent` | `oklch(45% 0.180 350)` | **the signal** |

The magenta is a chart's print colour, not a brand fill. It holds **under 5% of any screen**:
the primary control, link underlines, the active tab and nav item, and the footnote
superscripts. Nothing else. There is no per-section hue any more — one register means one voice.

**Colour never carries meaning alone.** Every section is named in words, every footnote marker
is a numeral before it is a colour.

**Measured contrast**, read off the live page rather than estimated. Lowest pair is **4.88:1**
against a 3:1 bar for a focus ring, and **5.58:1** for the smallest body text against 4.5:1.

| Pair | Ratio |
|---|---|
| project name on the sheet | 16.0:1 |
| footnote and method text on the sheet | 13.6:1 |
| row description, folio, table heads, row numbers on the sheet | 8.3:1 |
| magenta superscripts and footnote numerals on the sheet | 6.8:1 |
| hero lede and nav links on the paper | 10.1:1 |
| prose on a paper-2 band | 9.2:1 |
| spec labels and pull-quote attributions on a paper-2 band | 5.6:1 |
| primary button text on the magenta fill | 7.6:1 |
| text and links on the ink bands | 16.0:1 |
| the closing line's sub-text and colophon on ink | 8.2:1 |
| focus ring on the paper | 4.9:1 |
| focus ring on the ink bands | 16.0:1 |

The ring turns from magenta to sheet on the two ink bands, where the magenta falls to 2.45:1.

### Type — three families, three jobs

- **Hanken Grotesk** (500, 600) — every heading, the wordmark, controls, nav. The grotesk sets
  structure. The serif never sets a head.
- **Newsreader** (400, 500, italic) — body, ledes, labels, captions and table heads. Labels are
  the body face a step smaller, sentence case, **never tracked and never mono**.
- **IBM Plex Mono** (400, 500) — numerals only, tabular, right-aligned, decimals in line. If it
  is mono, it is a measurement.

Three families, one of them an outlier with a single role. Body 16px at 1.55.

### Space, shape, depth

4px base: 2 · 4 · 8 · 12 · 16 · 24 · 40 · 64 · 96 · 144. **Square corners**, 2px at most on a
control. No cards and no shadows at all: depth is a rule and a paper step. Two rule weights,
1px hairline and 2px bar, and nothing heavier. Container caps at 1440px with 64px gutters.

### Imagery

Everything shown is Adam's own. The portrait runs **full colour** on the closing ink band; the
AnalytIQ screens and the three notebook plots sit in **plates** — a sheet-coloured mat, a 1px
inset keyline, a caption carrying a fact. Charts keep their true colours, because the colours
are data. The theme's muted photo treatment is deliberately not applied to either.

### Motion

The theme's own register is still. One quiet entrance was kept because it was asked for: an 8px
rise over 420ms, staggered 35ms down the register's rows so the table draws its own rules in.
After that, nothing moves but state. `prefers-reduced-motion` is honoured, and the page renders
complete with scripting off.

---

## 4. The signature element

**The caveat column.** Every row in the register ends in a figure, and every figure that is
bounded ends in a magenta superscript pointing at the footnote that says where it stops being
trustworthy — `01  TechnoGlobal  US GAAP  $141M¹`. Hovering or focusing the row lights its own
footnote.

Its proof is the one chart set large: a gradient-boosting feature importance plot where Release
Clause carries 0.68 of the model's weight. A release clause is a multiple of market value, which
is the thing being predicted. The chart is the evidence that R² .992 is leakage, published by
the person whose model it is.

That is the whole argument of the page made visible: the layout itself promises that every
number has its limit printed underneath.

---

## 5. Touchpoints

| | |
|---|---|
| Favicon / app icon | ÆH monogram, `assets/favicon.png`, legible at 16px |
| Portrait | `assets/adam.jpg`, **full colour**, closing the page on the ink band |
| Social preview | 1200×630, mark on paper with the headline |
| Resume PDFs | Finance and Analytics, both in the hero and the close |
| LinkedIn / GitHub | Same headline wording as the hero, so the story matches |
