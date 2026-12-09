# NaijaNLP: Nigerian Low-Resource Languages Research & Resources Hub

[![Validate Metadata](https://github.com/ijdutse/naija-nlp/actions/workflows/validate-metadata.yml/badge.svg)](https://github.com/ijdutse/naija-nlp/actions/workflows/validate-metadata.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE.md)

A structured, searchable, and community-driven research hub for Natural Language Processing (NLP) in Nigerian low-resource languages, grounded in the survey paper:

- **ACM Computing Surveys (Final Published Version)**: [*NaijaNLP: A Survey of Nigerian Low-Resource Languages*](https://dl.acm.org/doi/10.1145/3872745) (DOI: `10.1145/3872745`, Isa Inuwa-Dutse, published online December 1, 2026)
- **Open-Access Preprint (v3)**: [`arXiv:2502.19784`](https://arxiv.org/pdf/2502.19784) (revised September 24, 2026)

---

## Verified Catalog Snapshot

- **317 Research Publications**: All 314 bibliographic references from ACM Computing Surveys `10.1145/3872745` plus foundational repository entries.
- **80 Datasets & Corpora**: Extracted across survey Tables 1–5 (with Table 6 Annotation, Validation, IAA, and Accessibility ratings) and repository sources (`41` publicly downloadable, `39` upon request/unknown, `1` broken link documented).
- **15 Tools, Software & Methodologies** and **7 Pretrained Models** (AfriBERTa, MasakhaNER XLM-R, NLLB-200, M2M-100, Yorùbá ADR, OkwuGbé, YorubaTwi-Embedding).
- **18 Linguistic Resources**: Dictionaries, WordNets, sentiment lexicons, grammars, numeral converters, dialectal & proverb recordings.
- **15 Research Project Ideas**: Literature-grounded Undergraduate, MSc, PhD, Academic, and Industry proposals mapped directly to datasets, tools, and benchmarks.
- **15 Communities & Initiatives**: Masakhane, HausaNLP, Niger-Volta LTI, AfriHate, Alt-i, AI4D Collaborative, AI4D African Languages Lab, Lacuna Fund, SADiLaR, AfricaNLP Workshops, and SemEval.

---

## Repository Architecture

```text
├── papers/                 # Structured publications catalog (papers.json) + research-papers.md
├── datasets/               # Curated datasets with quality indicators (datasets.json)
├── tools/                  # Executable software, frameworks, APIs, and methodologies (tools.json)
├── models/                 # Pretrained models registry (models.json)
├── linguistic-resources/   # Dictionaries, lexicons, grammars, dialects, orthography (linguistic-resources.json)
├── benchmarks/             # Evaluation suites (benchmarks.json)
├── projects/               # Research Ideas & Project Explorer (projects.json)
├── tutorials/              # Learning guides and starter codebases (tutorials.json)
├── communities/            # Research labs and communities (communities.json)
├── initiatives/            # Workshops, funding collaboratives, and programs (initiatives.json)
├── metadata/               # Master, category, language, theme indexes, QA report & submission queue
├── schemas/                # JSON Schema definitions for automated validation
├── documentation/          # Architecture, QA provenance rules, and roadmap
└── scripts/                # Automated validator and index generator (validate_repo.mjs)
```

---

## Running Locally & Validating Contributions

```bash
npm install
npm run validate   # Checks duplicates, missing fields, URLs, and rebuilds metadata/ indexes
npm run dev        # Launches the NaijaNLP Research Hub web interface on http://0.0.0.0:3000
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [documentation/ARCHITECTURE.md](documentation/ARCHITECTURE.md), and [documentation/VALIDATION_AND_QA.md](documentation/VALIDATION_AND_QA.md) for contribution workflows and verification standards.

---

## License

Licensed under the [MIT License](LICENSE.md) — Copyright (c) 2025 Isa Inuwa-Dutse.
