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
Classic    ──────────●─  Modern
Serious    ─●──────────  Playful
Premium    ──●─────────  Accessible
Minimal    ─●──────────  Expressive
Warm       ─────────●──  Technical
```

---

## 2. Verbal identity

**Tagline** — *Analysis that ships.*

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

### Colour — graphite and signal amber

The old palette was the default teal every AI-adjacent site uses. Amber is the reasoned choice:
it is the colour of **financial terminals and instrument panels** — precision and finance in one
hue — and it is rare enough in developer portfolios to be recognisable. Graphite carries the
weight of the ÆH mark without going pure black.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0A0B0D` | `#FAFAF8` | Page |
| `--surface` | `#14171B` | `#FFFFFF` | Cards |
| `--border` | `#242931` | `#E3E3DE` | Hairlines |
| `--text` | `#ECEEF1` | `#14161A` | Body |
| `--text-muted` | `#9BA3AE` | `#585F6A` | Secondary |
| `--brand` | `#F5A524` | `#F5A524` | Fills, rules, marks |
| `--brand-strong` | `#F7B44A` | `#8A5A05` | Brand-coloured **text** |

**Contrast, measured against the background actually used**

| Pair | Ratio | Needs | |
|---|---|---|---|
| `--text` on `--bg` (dark) | 15.6:1 | 4.5 | ✅ |
| `--text-muted` on `--bg` (dark) | 7.7:1 | 4.5 | ✅ |
| `--text-faint` on `--bg` (dark) | 5.7:1 | 4.5 | ✅ |
| `--text-faint` on `--surface-2` (dark, worst case) | 4.9:1 | 4.5 | ✅ |
| `--brand-strong` on `--brand-soft` over surface (tags) | 8.2:1 | 4.5 | ✅ |
| `--on-brand` on `--brand` fill (buttons) | 8.6:1 | 4.5 | ✅ |
| `--text` on `--bg` (light) | 17.3:1 | 4.5 | ✅ |
| `--text-muted` on `--bg` (light) | 6.2:1 | 4.5 | ✅ |
| `--text-faint` on `--surface-2` (light, worst case) | 4.7:1 | 4.5 | ✅ |
| `--brand-strong` on `--bg` (light) | 5.7:1 | 4.5 | ✅ |

Measured, not estimated. `--text-faint` was first set to `#6B7482`, which measured 3.6–4.2:1
and failed on every surface; it is now `#828B99` in dark and `#656D7A` in light. Worst case is
always the lightest dark surface (`--surface-2`) and the darkest light surface.

`--brand` at `#F5A524` is **1.9:1 on white** and is therefore never used as text in light mode —
`--brand-strong` resolves to a dark brass there. Brand colour covers roughly 8% of the screen.

**Semantics stay distinct from the brand.** Warning is `#D97757`, a clearly separate red-orange,
so an amber rule never reads as an alert. The portfolio uses no warning states; the tokens exist
for completeness.

### Type

Two families. **Archivo** is the grotesque closest to the heavy geometry of the ÆH mark, and
carries both display and body. **JetBrains Mono** marks anything that is data — metrics, counts,
tags, dates — so numbers read as measurements rather than prose.

Scale on a 1.25 ratio: 12 · 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61.
Body 16–17px at 1.62 line-height, measure capped at 68 characters. Three weights: 400, 600, 700.

### Space, shape, depth

4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96.
Radius **3 / 6 / 10px** — tight, because precise reads in the corners. Borders carry structure
rather than shadows; two shadow levels exist and are used only on raised actions.

### Motion
180ms for feedback, 300ms for transitions, one curve: `cubic-bezier(.2,.8,.2,1)`.
Motion explains a state change or it does not happen. `prefers-reduced-motion` is honoured, and
every reveal has a hard fallback to visible.

---

## 4. The signature element

**The amber rule.** A 2px amber line that marks whatever matters, and appears nowhere else:

- under the hero headline's key phrase
- as the left edge of a card on hover
- beneath the active nav item
- as the top edge of the stat strip
- before every section eyebrow

One detail, repeated in five places. Remove the logo and the rule still identifies the page.

---

## 5. Touchpoints

| | |
|---|---|
| Favicon / app icon | ÆH monogram, `assets/favicon.png`, legible at 16px |
| Social preview | 1200×630, mark on graphite with the tagline |
| Resume PDFs | Same two-family pairing; already carry the portfolio URL |
| LinkedIn / GitHub | Same headline wording as the hero, so the story matches |
