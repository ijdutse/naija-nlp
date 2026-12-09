# Validation & Automation Scripts (`scripts/`)

← [Back to Hub Front Page](../README.md)

Automation scripts supporting metadata integrity, OpenAlex bibliographic enrichment, HTTP link health auditing, and automatic index generation.

---

## Script Inventory

| File | Command | Purpose |
| :--- | :--- | :--- |
| [`validate_repo.mjs`](./validate_repo.mjs) | `npm run validate` | Validates all domain JSON catalogs (`papers`, `datasets`, `tools`, `models`, `linguistic-resources`, `benchmarks`, `communities`, `initiatives`, `funding-calls`, `tutorials`, `projects`), checks cross-repo ID uniqueness, detects duplicate DOIs/titles, flags malformed URLs, verifies project `linked_resources` references, and regenerates [`../metadata/`](../metadata/README.md) indexes + [`qa-report.json`](../metadata/qa-report.json). |
| [`enrich_papers.mjs`](./enrich_papers.mjs) | `npm run enrich-papers` | Queries the OpenAlex Works API (`exact title + year` matching) to populate missing DOIs, open-access URLs, and abstracts in [`../papers/papers.json`](../papers/papers.json) without fabricating metadata. |
| [`check_links.mjs`](./check_links.mjs) | `npm run check-links` | Audits live HTTP reachability across datasets, tools, models, linguistic resources, benchmarks, tutorials, communities, initiatives, and funding portals, outputting [`../metadata/link-health-report.json`](../metadata/link-health-report.json). |

---

## GitHub Actions Workflows
- [`.github/workflows/validate-metadata.yml`](../.github/workflows/validate-metadata.yml): Runs `npm run validate`, `npm run lint`, and `npm run build` on push, PR, and weekly schedule.
- [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml): Builds and deploys the web hub to GitHub Pages.
- [`.github/workflows/link-health.yml`](../.github/workflows/link-health.yml): Runs weekly HTTP link-health verification.
