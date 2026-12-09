# Research Papers (`papers/`)

Structured catalog of publications referenced in *NaijaNLP: A Survey of Nigerian Low-Resource Languages* (ACM Computing Surveys, DOI `10.1145/3872745` / `arXiv:2502.19784v3`) and the `ijdutse/naija-nlp` repository.

- **Structured Data**: [`papers.json`](./papers.json) (validated against [`../schemas/publication.schema.json`](../schemas/publication.schema.json))
- **Legacy Markdown Table**: [`research-papers.md`](./research-papers.md)

## Contribution Requirements
1. Assign the next sequential stable ID (`pub-XXX`).
2. Verify DOI or publisher/open-access URL directly; mark unavailable fields as `null` or `"Requires verification"`.
3. Run `npm run validate` before opening a Pull Request.
