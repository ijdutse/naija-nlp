# Research Publications (`papers/`)

← [Back to Hub Front Page](../README.md)

Structured catalog of **317 publications** covering Nigerian low-resource NLP, anchored by the 314 bibliographic references in [*NaijaNLP: A Survey of Nigerian Low-Resource Languages*](https://dl.acm.org/doi/10.1145/3872745) (*ACM Computing Surveys*, DOI `10.1145/3872745` / [`arXiv:2502.19784v3`](https://arxiv.org/pdf/2502.19784)) plus foundational repository records.

---

## Folder Inventory

| File | Purpose |
| :--- | :--- |
| [`papers.json`](./papers.json) | Canonical machine-validated catalog (`317` entries, schema [`../schemas/publication.schema.json`](../schemas/publication.schema.json)) |
| [`research-papers.md`](./research-papers.md) | Legacy curated Markdown reference list preserved from `ijdutse/naija-nlp` |

---

## Collection Overview & Theme Distribution

- **Total Catalogued Publications**: `317` (`314` explicitly cited in the ACM survey; `3` unique repository additions)
- **Verification Breakdown**: `86` verified with live DOI or publisher/open-access URL · `231` partially verified with bibliographic records (pending open-access/DOI enrichment)

| Research Theme | Publication Count |
| :--- | :---: |
| Machine translation | 77 |
| Named entity recognition | 77 |
| Multilingual and cross-lingual NLP | 73 |
| Text classification | 48 |
| Speech recognition | 41 |
| Computational linguistics | 41 |
| Other / Survey & Foundational | 39 |
| Part-of-speech tagging | 32 |
| Sentiment analysis | 31 |
| Text summarisation | 29 |
| Language modelling | 25 |
| Diacritic restoration & orthography | 23 |
| Morphological analysis | 20 |
| Generative AI and LLMs | 14 |
| Information extraction / Speech synthesis / QA / LID | 15 combined |

---

## How to Explore & Contribute

1. Filter by language (`Hausa`, `Yorùbá`, `Igbo`, `Nigerian Pidgin`, `Tiv`, `Fulfulde`, `Kanuri`), NLP task, or verification status in [`papers.json`](./papers.json) or via the web hub (`npm run dev`).
2. To add a new publication, assign the next sequential ID (`pub-XXX`), verify the DOI or open-access URL directly, and keep unavailable fields as `null` or `"Requires verification"`.
3. Validate with `npm run validate` or submit via [`.github/ISSUE_TEMPLATE/submit-paper.yml`](../.github/ISSUE_TEMPLATE/submit-paper.yml).
