# Enhanced ACT-Style OER Question Bank

A reproducible, rights-aware bank of **2,609 four-option questions** for targeted enhanced-ACT practice. Every item includes an answer key, structured explanation, ACT-specific taxonomy, five-tier estimated difficulty, provenance, and autonomous QA metadata.

This is an independent educational resource. ACT is a trademark of ACT Education Corp.; this project is not affiliated with, approved by, or endorsed by ACT. No official ACT or PineSAT question content is included.

## What is included

| Section | Items | Enhanced-ACT reporting categories |
|---|---:|---|
| English | 760 | Production of Writing; Knowledge of Language; Conventions of Standard English |
| Math | 697 | Number & Quantity; Algebra; Functions; Geometry; Statistics & Probability; Integrating Essential Skills |
| Reading | 540 | Key Ideas and Details; Craft and Structure; Integration of Knowledge and Ideas |
| Science | 612 | Interpretation of Data; Scientific Investigation; Evaluating Scientific Arguments and Models with Evidence |
| **Total** | **2,609** | 31 skills and subskills; difficulty tiers 1–5 |

The release contains 2,489 project-original questions published under CC BY 4.0 and 120 screened public-domain NAEP questions. Source lineage is explicit on every record. “OER” describes the released licensing; it does not mean that all 2,609 items were scraped from third-party sites.

## Enhanced-ACT alignment

The taxonomy and operational practice-set builder follow the enhanced ACT rather than SAT domains. Form-eligible content includes:

- English: 40 operational items in five passage units (10/10/10/5/5), all with explicit stems.
- Math: 41 operational practice items selected across the six ACT mathematics reporting categories; at least 140 bank items carry the cross-cutting `modeling` tag.
- Reading: 27 operational items in three nine-item passages, including literary, informational, and paired/visual-quantitative-information material.
- Science: 34 operational items in six units: two data representation, three research summaries, and one conflicting viewpoints.
- Science is identified as optional, and no SAT-style “Reading and Writing” domain is used.

The blueprint is based on ACT’s [2026 Design Framework for the ACT Enhancements](https://www.act.org/content/dam/act/unsecured/documents/R2519-Design-Framework-for-the-ACT-Enhancements-2026-02.pdf) and [official preparation page](https://www.act.org/content/act/en/products-and-services/the-act/test-preparation.html). See [METHODOLOGY.md](METHODOLOGY.md) for the translation rules.

## Quick start

Python 3.9+ is sufficient; the repository has no runtime dependencies.

```bash
python3 act_bank.py stats
python3 act_bank.py validate
python3 act_bank.py drill --section math --skill algebraic_manipulation --difficulty 3 --count 20 --output drill.json
python3 act_bank.py assemble --section all --output operational-practice.json
python3 act_bank.py plan --section reading --days 14 --items-per-day 15 --output reading-plan.json
```

Use `python3 act_bank.py drill --help` to see category, skill, subskill, difficulty, modeling-tag, seed, answer-hiding, and output controls. Fixed seeds make selections reproducible. Drill exports are self-contained: referenced stimuli travel with the questions.

## Repository map

```text
act_bank.py                         drill, form, plan, stats, validation CLI
data/questions.json[ l ]            canonical item data
data/stimuli.json[ l ]              passages, tables, and unit context
data/sections/*.json                section-specific exports
data/act_question_bank.sqlite3       indexed relational copy
data/manifests/release_manifest.json counts and release digest
schemas/                             JSON Schemas
taxonomy/                            enhanced-ACT taxonomy and exact quotas
sources/                             source registry, snapshots, candidates
assets/naep/                         referenced source visuals only
scripts/                             deterministic build and QA
tests/                               release and CLI tests
reports/                             machine-readable acceptance evidence
examples/                            ready-to-use drill, form, and study plan
```

## Release gates

`python3 act_bank.py validate` independently checks exact counts and quotas, unique complete-item fingerprints, answer keys, full explanation structure, provenance and licensing, form passage shapes, difficulty labels, math answer recomputation, source-key relabeling, visual hashes and alt text, copyediting/bias heuristics, SQLite integrity, and manifest agreement. The release is complete only when every check passes.

Difficulty is an expert estimate, not an empirical ACT scale. Review status is `ai_verified`, not human reviewed. Automated checks substantially reduce errors but do not replace psychometric field testing or professional accessibility/legal review. See [LIMITATIONS.md](LIMITATIONS.md).

## License and attribution

Code is MIT licensed. Project-original data is CC BY 4.0; identified U.S. government NAEP records are public domain. Record-level terms override the aggregate default. See [RIGHTS_AND_ATTRIBUTION.md](RIGHTS_AND_ATTRIBUTION.md), [LICENSE-CODE](LICENSE-CODE), and [LICENSE-DATA](LICENSE-DATA).
