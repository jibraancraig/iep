# IEP Goal Generator (US) – Cursor Build Instructions

## OBJECTIVE
Build a **deterministic, rule‑based web app** that generates **IDEA‑aligned IEP goals** for US teachers and parents.

This tool must:
- Be fast, predictable, and non‑AI
- Generate **measurable, defensible IEP goals**
- Work entirely with **Accuracy % goals (v1 scope)**
- Be simple enough to sell on **Teachers Pay Teachers (TPT)** as a one‑time purchase

Do **not** overbuild. Do **not** add features outside the defined scope.

---

## PRODUCT DEFINITION
**Name:** IEP Goal Generator (US)

**Primary Users:**
- US Special Education teachers
- General education teachers with IEP students
- Parents (homeschool / advocacy)

**Core Problem Solved:**
- Writing SMART, IDEA‑compliant IEP goals is slow and mentally taxing
- Existing solutions are static PDFs or poorly written goal banks

**Solution:**
A structured web tool that converts a few inputs into:
1. Annual IEP goal
2. 3 scaffolded short‑term objectives
3. Progress monitoring plan
4. Parent‑friendly explanation

---

## STRICT MVP SCOPE (DO NOT EXPAND)

### Supported Domains (ONLY THESE)
- Reading
- Math
- Behavior

### Skills per Domain
**Reading**
- Comprehension
- Decoding
- Fluency
- Vocabulary

**Math**
- Calculation
- Word Problems
- Number Sense
- Math Facts

**Behavior**
- Task Initiation
- On‑task
- Transitions
- Self‑regulation

### Measurement Type
- **Accuracy % ONLY**

No frequency. No duration. No AI.

---

## USER INPUTS
- Domain
- Skill (filtered by domain)
- Baseline accuracy % (0–100)
- Target accuracy % (0–100, must be > baseline)
- Timeframe: 9 weeks | Semester | IEP year
- Measurement method (CBM, Work samples, Teacher-made assessments, Observation)

---

## OUTPUTS
1. Annual Goal
2. 3 Objectives
3. Progress Monitoring
4. Parent-Friendly Translation

---

## TECH STACK
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- JSON-based template engine

---

## DIRECTORY STRUCTURE
(See conversation – must match exactly)

---

## ACCEPTANCE TEST
Reading → Comprehension → 45% → 80% → IEP year → CBM

---

## WHAT NOT TO DO
No AI. No auth. No subscriptions. No scope creep.
