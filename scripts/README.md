# Validation & Automation Scripts (`scripts/`)

← [Back to Hub Front Page](../README.md)

Automation scripts supporting metadata integrity, duplicate prevention, referential link checks, and automatic index generation.

---

## Script Inventory

| File | Command | Purpose |
| :--- | :--- | :--- |
| [`validate_repo.mjs`](./validate_repo.mjs) | `npm run validate` | Validates all domain JSON catalogs (`papers`, `datasets`, `tools`, `models`, `linguistic-resources`, `benchmarks`, `communities`, `initiatives`, `funding-calls`, `tutorials`, `projects`), checks cross-repo ID uniqueness, detects duplicate DOIs/titles, flags malformed URLs, verifies project `linked_resources` references, and regenerates [`../metadata/`](../metadata/README.md) indexes + [`qa-report.json`](../metadata/qa-report.json). |

> Executed automatically on every push and Pull Request via [`../.github/workflows/validate-metadata.yml`](../.github/workflows/validate-metadata.yml).
