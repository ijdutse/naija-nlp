# Validation, Provenance & Quality Assurance (`documentation/VALIDATION_AND_QA.md`)

## Provenance Separation
1. `survey_acm_2026`: Extracted from ACM Computing Surveys (`DOI: 10.1145/3872745`) and `arXiv:2502.19784v3`.
2. `github_repo`: Original `ijdutse/naija-nlp` Markdown records.
3. `supplementary_verified` / `community_submission`: Community PRs verified by maintainers.

## Controlled Discovery Workflow
Pending candidates (including automated/AI-discovered leads) are staged in `metadata/submission-queue.json` with `review_status: "pending_review"`. They are NEVER merged automatically into verified catalogs without human DOI/URL/license checks.

## Automated Checks (`npm run validate`)
- Duplicate ID, DOI, and normalized title/name detection
- Required schema field completeness checks
- URL syntax & truncated-placeholder detection
- Project-to-resource referential integrity verification
