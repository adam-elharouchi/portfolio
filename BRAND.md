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

### The form: a working paper, set editorially

The page is organised the way an analyst's own file is. Two cover stories carry the things that
are live and running; everything else is a **numbered schedule** — a ruled table where each row
is `number · engagement · method · result`, the result right-aligned in mono so the figures
line up down the page, and the caveats pulled out as **numbered footnotes** underneath rather
than buried in body copy. The editorial half is what keeps it from reading as a spreadsheet:
a serif display face, an asymmetric hero, a drop cap on the cover story, one pull quote.

### Colour — warm paper, four domains

**Light only, and never white.** The surface is `#FDFAF3` — paper, not screen. It sits warmer
than the portrait's backdrop, so the photograph belongs on the page instead of being cut out
of it, and the near-black ÆH mark needs no inversion.

Each domain owns one hue, carried through the rule above its
heading, its row numbers and its figure column. Each has a **text shade** that passes contrast and a **line shade** used only for
rules and fills.

| Domain | Text | Rule / fill | Tint | Carries |
|---|---|---|---|---|
| **Amber** | `#8A5509` | `#C47A14` / `#F0A92E` | `#FBEFD8` | Ventures, hero, primary CTA |
| **Green** | `#1B6B4A` | `#2E9B6B` | `#E2F0E8` | Finance & Strategy |
| **Blue** | `#1C5A96` | `#2E7CC4` | `#E1ECF7` | Data & Analytics |
| **Slate** | `#2A2F37` | `#6B7280` | `#EDE8DC` | Experience & Leadership |
| **Clay** | `#B4471F` | — | `#F9E7DF` | The limits — footnotes, caveats, the NDA note |

Clay is the one hue that is not a domain. It marks **what the work does not prove** — every
footnote, every caveat, the hero kicker. Giving the limits their own colour is the palette
agreeing with voice rule 2.

Colour is scoped in CSS, not repeated by hand: a section sets `--accent`, `--accent-line`,
`--accent-fill` and `--accent-soft`, and every component inside it inherits them.

**Colour never carries meaning alone** — every section is named in words and numbered, and
every footnote marker is a numeral before it is a colour.

**Measured contrast** — computed on the pairs actually used, not estimated. Lowest is **4.6:1**
against a 4.5:1 requirement for body text. The `*-line` shades are below that and are therefore
used **only** for rules, borders and fills, which answer to the 3:1 non-text bar.

| Pair | Ratio |
|---|---|
| `--ink` `#191714` on paper | 17.2:1 |
| `--ink-2` `#55504A` on paper | 7.7:1 |
| `--ink-3` `#7A7265` on paper (smallest text on the page) | 4.6:1 |
| slate on paper | 12.9:1 |
| blue on paper · on its own tint | 6.8:1 · 5.9:1 |
| green on paper · on its own tint | 6.2:1 · 5.5:1 |
| amber text on paper · on its own tint | 6.0:1 · 5.5:1 |
| clay on paper | 5.2:1 |
| footnote text `#6B3A26` on clay tint | 7.8:1 |
| panel text `#6A4A12` on amber tint | 7.1:1 |
| `#2B1A02` on the amber fill (primary CTA) | 8.3:1 |

Two earlier values failed and were replaced: `--text-faint` at `#6B7482` measured 3.6–4.2:1,
and the first `--ink-3` at `#8B8375` measured 3.6:1. Raw amber `#C47A14` is 3.3:1 on paper and
is never used as text.

### Type — three families, three jobs

- **Fraunces** (variable serif, optical size 120) — display only: the headline, section titles,
  project names, figures, pull quotes, the drop cap. It supplies the editorial half of the form.
- **Archivo** — body and UI. The grotesque closest to the heavy geometry of the ÆH mark.
- **JetBrains Mono** — anything that is a measurement: the figure column, row numbers, dates,
  method labels, section tags, captions. If it is mono, it is data.

Three families is one more than the usual ceiling, and it is deliberate: the mono is a data
marker rather than a voice, and the serif appears only at display sizes. Weights: 400, 600, 700.
Body 17px at 1.62, measure capped at 62 characters.

### Space, shape, depth

4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96.
Radius **3 / 4 / 5px**, plus a pill for buttons — tight, because precise reads in the corners.
Structure is carried by **rules**, not shadows; the page has no shadows at all. Content column
caps at 1080px.

### Imagery

One photograph, in full colour, framed by a single hairline rule and nothing else. Product work appears as framed **plates** (a numbered screenshot with a mono
caption), the same convention a report uses for an exhibit.

### Motion
180ms for feedback, 300ms for transitions, one curve: `cubic-bezier(.2,.8,.2,1)`.
Motion explains a state change or it does not happen. `prefers-reduced-motion` is honoured, and
the reveal has three independent paths to visible so nothing can stay hidden.

---

## 4. The signature element

**The numbered schedule row.** `01 · TechnoGlobal · US GAAP · $141M¹` — a serif name, a mono
method, a right-aligned figure in the domain's colour, and a superscript pointing at the
footnote that says where the figure stops being trustworthy.

It is the one detail that would identify the page with the logo removed, and it repeats
everywhere: the figures band under the hero, the two schedules, the roles in Experience. The
same rule, 3px and in the domain's colour, sits above every section heading. The
footnote marker is the part that matters — the layout itself promises that every number has a
limit printed under it.

---

## 5. Touchpoints

| | |
|---|---|
| Favicon / app icon | ÆH monogram, `assets/favicon.png`, legible at 16px |
| Portrait | `assets/adam.jpg`, head and shoulders, **full colour** against the warm paper |
| Social preview | 1200×630, mark on paper with the headline |
| Resume PDFs | Finance and Analytics, both linked from the hero and the footer |
| LinkedIn / GitHub | Same headline wording as the hero, so the story matches |
