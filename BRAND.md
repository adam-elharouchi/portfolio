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

### Colour — one light theme, four domains

**Light only.** No dark mode and no toggle: one surface to design against, and the ÆH mark —
which is near-black — sits on it without inversion.

Five colours, each with a job. Nothing is decorative.

| Colour | Hex | Text shade | Carries |
|---|---|---|---|
| **Amber** | `#F5A524` | `#8A5A05` | The brand. Hero, Ventures, primary CTA |
| **Green** | `#16A34A` | `#136B34` | Finance & Strategy |
| **Blue** | `#2563EB` | `#1B5FA0` | Data & Analytics |
| **Ink** | `#14161A` | `#2A2F37` | Experience, headings, the mark |
| **Grey** | `#585F6A` / `#656D7A` | — | Everything structural |

Amber reads as financial terminals and instrument panels — finance and precision in one hue —
and is rare enough in developer portfolios to be recognisable. Green and blue then split the two
bodies of work a reader is choosing between, and ink anchors the record of what he has actually
done.

**Colour never carries meaning alone.** Every section is labelled in words, and a key at the top
of the project area states the mapping outright.

Neutrals hold roughly 80% of the screen; the four accents share the remaining 20% and never
appear in the same block.

**Measured contrast** — 28 text pairs checked in place, across every section and state.
Lowest is **4.7:1**, against a 4.5:1 requirement. Nothing fails.

| Pair | Ratio |
|---|---|
| `--text` on `--bg` | 17.3:1 |
| `--text-muted` on `--bg` | 6.2:1 |
| `--text-faint` on `--surface-2` (worst neutral) | 4.7:1 |
| green text on its own tint | 5.7:1 |
| blue text on its own tint | 5.5:1 |
| amber text on its own tint | 5.4:1 |
| ink text on its own tint | 10.3:1 |
| `--on-brand` on an amber fill | 8.6:1 |

Measured, not estimated. An earlier draft set `--text-faint` to `#6B7482`, which measured
3.6–4.2:1 and failed on every surface; it is now `#656D7A`. Raw amber `#F5A524` is 1.9:1 on
white and is therefore **never** used as text — only as a fill or a rule.

Semantics stay out of the domain set: warning is `#9A4A24`, a red-brown that cannot be confused
with the amber rule.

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

**The rule.** A 2px line that marks whatever matters, and appears nowhere else. It takes the
colour of the domain it sits in — amber in the hero and Ventures, green in Finance, blue in
Analytics, ink in Experience — so the signature also tells you where you are:

- under the hero headline's key phrase (amber)
- as the left edge of a card on hover
- beneath the active nav item (takes the colour of the section in view)
- as the top edge of the stat strip
- before every section eyebrow

One detail, repeated in five places. Remove the logo and the rule still identifies the page.

---

## 5. Touchpoints

| | |
|---|---|
| Favicon / app icon | ÆH monogram, `assets/favicon.png`, legible at 16px |
| Portrait | `assets/adam.jpg`, head and shoulders, toned back so the studio backdrop sits with the palette |
| Social preview | 1200×630, mark on graphite with the tagline |
| Resume PDFs | Same two-family pairing; already carry the portfolio URL |
| LinkedIn / GitHub | Same headline wording as the hero, so the story matches |
