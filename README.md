# IEP Goal Generator (US)

A **deterministic, rule-based** web app that generates IDEA-aligned IEP goals for US teachers and parents. Accuracy % only — no AI.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Acceptance test

**Input:** Reading → Comprehension → 45% baseline → 80% target → IEP year → CBM

**Expected:** The app generates:

1. **Annual Goal** — Comprehension goal with 80% accuracy, measured by CBM, over the IEP year.
2. **3 Objectives** — Scaffolded by reporting period (e.g., ~57%, ~68%, 80%).
3. **Progress Monitoring** — Frequency and method (e.g., every 2–4 weeks, CBM).
4. **Parent-Friendly Explanation** — Plain-language summary.

## Scope (MVP)

- **Domains:** Reading, Math, Behavior
- **Skills:** Per-domain (e.g., Reading: Comprehension, Decoding, Fluency, Vocabulary)
- **Measurement:** Accuracy % only
- **Stack:** Next.js (App Router), TypeScript, Tailwind, JSON templates

No AI, auth, or subscriptions.
# iep
