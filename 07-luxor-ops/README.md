# Luxor Ops — running a cafe off its own sales data

**Live client build · Flask + PostgreSQL · OR-Tools CP-SAT · Claude API**

🔗 **Deployed:** [luxor-ops-sopv.onrender.com](https://luxor-ops-sopv.onrender.com) *(sign-in required — it runs the real cafe's data)*

> Built for Luxor Cafe, an independent cafe in Cambridge, Massachusetts.
> Working prototype, 64 commits, still in active development.

## The problem

Luxor Cafe runs on three systems that don't talk to each other:

| Area | Today | What breaks |
|---|---|---|
| Sales | Clover POS | Sales data never reaches scheduling or stock |
| Scheduling | Sling, rebuilt by hand every week | The owner's single biggest time drain |
| Inventory | Nothing at all | No usage record, reorders by guesswork, waste invisible |

The consequences are the familiar ones for small hospitality: the owner's time
goes to admin, staffing follows habit rather than demand, fairness lives in the
owner's head, and stock either runs out or spoils.

## The idea

One sentence holds the whole system together: **every sale the cafe already
records should drive everything downstream** — what to restock, how many people
to schedule, and which quiet hours need a promotion.

That reframes the build. It isn't three tools bolted together; it's one data
flow with three outlets. Clover already captures every transaction, so the
information needed to solve all three problems is sitting there unused.

## What it does

**Scheduling.** An **OR-Tools CP-SAT** solver builds the week against coverage
requirements, staff availability and time-off requests, with a fairness table
tracking hours against each person's target. Add a shift by hand and it locks;
regenerate and the solver works around it.

The division of labour matters here: **the solver decides the schedule, the AI
only explains it.** A constraint solver is auditable and will not quietly
violate a rule to please a prompt. The Claude API writes the plain-English
summary of the week on top of a result it did not choose.

**Inventory.** Ingredient-level stock, where every sale draws down ingredients
through recipes — so usage is tracked without anyone recording it. Reorder
points flag what to buy; a variance view shows where stock went missing between
counts, making spills, over-pouring and spoilage visible for the first time.

Stock is counted by **barcode scanning on a phone** — a live scanner with a
photo fallback, reading short UPC-E codes, with unlisted items addable straight
from a scan.

**Promotions.** Suggestions drawn from the same data, each with its numbers: the
weekday 4–7pm lull, a quiet Sunday, an item selling below its usual pace. Type
an offer and it drafts the caption and an in-store sign.

The detail that proves the systems are genuinely connected: promotions are
**held back when stock is low**. It won't promote a Hazelnut Latte while the
syrup is short. That check is only possible because inventory is live.

## Stack

| | |
|---|---|
| Backend | Python 3.12, Flask (app factory + blueprints) |
| Data | PostgreSQL via Supabase, raw SQL migrations |
| Scheduling | Google OR-Tools CP-SAT |
| AI | Claude API — summaries and promotion drafts |
| Frontend | Jinja + HTMX + Tailwind, Chart.js |
| Scanning | zxing-cpp, with XCTest UI tests on the iPhone Simulator |
| Deploy | Render |

| | |
|---|---|
| Python | ~9,300 lines |
| Commits | 64 |
| Templates | 34 |
| Migrations | 18 |
| Tests | 21 files |

Styled to the cafe's own identity — the black, charcoal and warm gold from
luxorcafee.com — so it reads as the cafe's tool rather than a generic dashboard.

## Security note
Supabase's public API is locked out of every table; access goes through the
application's own layer. No credentials are committed.

## Skills
Constraint programming (CP-SAT) · operations research applied to rostering ·
relational schema design and raw SQL migrations · POS data integration ·
inventory and variance modelling · LLM integration with a clear boundary
between solver and explanation · barcode scanning · mobile UI testing ·
production deployment · building for a non-technical owner
