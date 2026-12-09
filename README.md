# NaijaNLP: Nigerian Low-Resource Languages Research & Resources Hub

[![Validate Metadata](https://github.com/ijdutse/naija-nlp/actions/workflows/validate-metadata.yml/badge.svg)](https://github.com/ijdutse/naija-nlp/actions/workflows/validate-metadata.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE.md)
[![ACM Computing Surveys](https://img.shields.io/badge/ACM%20Comput.%20Surv.-10.1145%2F3872745-14532D)](https://dl.acm.org/doi/10.1145/3872745)
[![Open-Access arXiv v3](https://img.shields.io/badge/arXiv-2502.19784v3-b31b1b)](https://arxiv.org/pdf/2502.19784)

> **A structured, verified, searchable, and community-governed research hub for Natural Language Processing (NLP) across Nigerian low-resource languages.**  
> Grounded in [*NaijaNLP: A Survey of Nigerian Low-Resource Languages*](https://dl.acm.org/doi/10.1145/3872745) (Isa Inuwa-Dutse, *ACM Computing Surveys*, DOI [`10.1145/3872745`](https://dl.acm.org/doi/10.1145/3872745), published online December 1, 2026) and open-access preprint [`arXiv:2502.19784v3`](https://arxiv.org/pdf/2502.19784) (revised September 24, 2026), evolving from [`ijdutse/naija-nlp`](https://github.com/ijdutse/naija-nlp).

---

## Quick Navigation

| Hub Section | Folder & Guide | Structured Catalog | Verified Count |
| :--- | :--- | :--- | :--- |
| **Research Publications** | [`papers/README.md`](papers/README.md) · [`research-papers.md`](papers/research-papers.md) | [`papers/papers.json`](papers/papers.json) | **317** publications (`314` survey refs + repo entries) |
| **Datasets & Corpora** | [`datasets/README.md`](datasets/README.md) · [`multilingual-datasets.md`](datasets/multilingual-datasets.md) | [`datasets/datasets.json`](datasets/datasets.json) | **80** datasets (`41` public · `38` upon request · `1` broken documented) |
| **NLP Tools & Frameworks** | [`tools/README.md`](tools/README.md) | [`tools/tools.json`](tools/tools.json) | **15** tools, packages, APIs & methodologies |
| **Pretrained Models** | [`models/README.md`](models/README.md) | [`models/models.json`](models/models.json) | **7** pretrained models & embeddings |
| **Linguistic Resources** | [`linguistic-resources/README.md`](linguistic-resources/README.md) | [`linguistic-resources/linguistic-resources.json`](linguistic-resources/linguistic-resources.json) | **18** dictionaries, lexicons, grammars & oral archives |
| **Evaluation Benchmarks** | [`benchmarks/README.md`](benchmarks/README.md) | [`benchmarks/benchmarks.json`](benchmarks/benchmarks.json) | **8** standardized & reference benchmarks |
| **Research Ideas & Projects** | [`projects/README.md`](projects/README.md) | [`projects/projects.json`](projects/projects.json) | **15** literature-grounded project proposals |
| **Research Funding & Bids** | [`initiatives/README.md`](initiatives/README.md) | [`initiatives/funding-calls.json`](initiatives/funding-calls.json) | **8** verified grant portals & open calls |
| **Workshops & Initiatives** | [`initiatives/README.md`](initiatives/README.md) | [`initiatives/initiatives.json`](initiatives/initiatives.json) | **8** workshops, shared tasks & labs |
| **Communities & Labs** | [`communities/README.md`](communities/README.md) | [`communities/communities.json`](communities/communities.json) | **7** research collectives & open-source hubs |
| **Tutorials & Starter Guides** | [`tutorials/README.md`](tutorials/README.md) · [`getting-started.md`](tutorials/getting-started.md) | [`tutorials/tutorials.json`](tutorials/tutorials.json) | **7** structured guides & tutorials |
| **Taxonomy, Indexes & QA** | [`metadata/README.md`](metadata/README.md) | [`metadata/master-index.json`](metadata/master-index.json) | **9** generated indexes, provenance & review queue |
| **JSON Schemas** | [`schemas/README.md`](schemas/README.md) | [`schemas/`](schemas/) | **6** formal schema definitions |
| **Architecture & Governance** | [`documentation/README.md`](documentation/README.md) | [`CONTRIBUTING.md`](CONTRIBUTING.md) | Architecture, QA provenance, roadmap & MIT licence |
| **Validation & CI Automation** | [`scripts/README.md`](scripts/README.md) | [`scripts/validate_repo.mjs`](scripts/validate_repo.mjs) | Automated checks & [`.github/workflows/validate-metadata.yml`](.github/workflows/validate-metadata.yml) |
| **Changelog & Updates** | [`updates/README.md`](updates/README.md) | [`updates/latest-updates.md`](updates/latest-updates.md) | Release log & controlled submission notes |

---

## Primary Survey Provenance & Scope

- **Final Published Version**: Isa Inuwa-Dutse, *NaijaNLP: A Survey of Nigerian Low-Resource Languages*, ACM Computing Surveys (published online `2026-12-01`, DOI: [`10.1145/3872745`](https://dl.acm.org/doi/10.1145/3872745)).
- **Open-Access Version Examined**: [`arXiv:2502.19784v3`](https://arxiv.org/pdf/2502.19784) (revised `2026-09-24`) — `293` reviewed primary studies, `314` bibliography entries, `27.6%` novel resource introduction rate (~81 studies introducing new datasets/resources).
- **Provenance & Verification Policy**: All records preserve distinctions between original survey items (`survey_acm_2026`), repository additions (`github_repo`), and community queue submissions ([`metadata/submission-queue.json`](metadata/submission-queue.json)). Missing metadata is recorded explicitly rather than invented; see [`metadata/survey-provenance.json`](metadata/survey-provenance.json) and [`metadata/qa-report.json`](metadata/qa-report.json).

---

## Research Ideas & Project Explorer

The [`projects/`](projects/README.md) directory houses **15 concrete, literature-grounded project proposals** across **Undergraduate**, **MSc**, **PhD**, **Academic**, and **Industry** tracks. Every proposal distinguishes **established survey gaps** from **hypotheses requiring investigation** and maps directly to usable datasets (`ds-*`), tools (`tool-*`), linguistic resources (`ling-*`), benchmarks (`bench-*`), and tutorials (`tut-*`) via [`metadata/project-resource-map.json`](metadata/project-resource-map.json).

| ID | Level | Theme | Target Languages | Project Title |
| :--- | :--- | :--- | :--- | :--- |
| [`proj-001`](projects/projects.json) | MSc | Foundational NLP | Igbo, Yorùbá | Unified Diacritic & Tone Restoration Benchmark for User-Generated Igbo and Yorùbá Text |
| [`proj-002`](projects/projects.json) | PhD | Foundational NLP | Fulfulde, Kanuri, Tiv | First Open-Access Annotated Text & POS Corpus for Kanuri, Fulfulde, or Tiv |
| [`proj-003`](projects/projects.json) | Undergraduate | Foundational NLP | Yorùbá, Igbo, Hausa | Computational Parsing & Normalization of Vigesimal and Subtractive Nigerian Numerals |
| [`proj-004`](projects/projects.json) | MSc | Multilingual AI & LLMs | Hausa, Igbo, Yorùbá | Parameter-Efficient Adaptation of Open-Weight Multilingual LLMs for Nigerian Reading Comprehension |
| [`proj-005`](projects/projects.json) | PhD | Multilingual AI & LLMs | Hausa, Igbo, Yorùbá, Pidgin | Indigenous Nigerian Tokenization & Vocabulary Efficiency Study for Pretrained LLMs |
| [`proj-006`](projects/projects.json) | MSc | Speech Recognition & Synthesis | Hausa, Yorùbá, Igbo, Pidgin | Code-Switched Nigerian Speech Recognition (Hausa/Yorùbá/Igbo + English/Pidgin) |
| [`proj-007`](projects/projects.json) | MSc | Machine Translation | Hausa, Igbo, Yorùbá, Pidgin | Direct Nigerian-to-Nigerian Neural Machine Translation Without English Pivoting |
| [`proj-008`](projects/projects.json) | PhD | Generative AI & Linguistic Change | Hausa, Igbo, Yorùbá | Measuring LLM-Induced Orthographic Drift and Tone Simplification in Nigerian Languages |
| [`proj-009`](projects/projects.json) | MSc | AI Safety & Trustworthy AI | Hausa, Igbo, Yorùbá, Pidgin | Culturally Grounded Hate Speech, Sexism & Threat Detection Across Nigerian Social Platforms |
| [`proj-010`](projects/projects.json) | Academic | Cultural & Dialectal Representation | Yorùbá, Igbo | Cross-Dialect Generalization of Yorùbá and Igbo NLP Beyond Standard Orthography |
| [`proj-011`](projects/projects.json) | Industry | Healthcare & Domain-Specific NLP | Yorùbá, Hausa, Pidgin, Igbo | Antenatal & Maternal Health Speech-to-Text and Conversational Triage in Yorùbá, Hausa & Pidgin |
| [`proj-012`](projects/projects.json) | Undergraduate | Language Preservation | Yorùbá, Hausa, Igbo | Digital Archiving & Semantic Indexing of Yorùbá Proverbs (Òwe) and Oral Folktales |
| [`proj-013`](projects/projects.json) | Undergraduate | Educational Applications | Yorùbá, Igbo, Hausa | Iterative Computer-Assisted Language Learning (CALL) Tools with Automated Tone Feedback |
| [`proj-014`](projects/projects.json) | Academic | AI Governance & Responsible Tech | All Nigerian Languages | Dataset Quality Auditing, Datasheets & Sovereign Licensing Standards for NaijaNLP |
| [`proj-015`](projects/projects.json) | Industry | Foundational NLP | Hausa, Pidgin, Igbo | Abbreviation, Slang & Noise Normalization for Hausa and Nigerian Pidgin Social Media |

> Browse full research questions, methodologies, metrics, ethical checklists, and modest-compute filters in [`projects/README.md`](projects/README.md) or launch the interactive web hub (`npm run dev`).

---

## Research Funding, Grants & Bids Calls

Real funding portals, institutional research grants, and open calls relevant to Nigerian and African low-resource NLP researchers, postgraduate teams, and community labs (curated in [`initiatives/funding-calls.json`](initiatives/funding-calls.json)):

| ID | Program / Fund | Funder / Consortium | Focus & Scope | Eligibility Region | Official Portal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `fund-001` | **Lacuna Fund — Language Datasets RFP** | Lacuna Fund | Open text, ASR speech, and MT datasets for underserved languages | LMICs (Sub-Saharan Africa priority) | [lacunafund.org/apply](https://lacunafund.org/apply/) |
| `fund-002` | **IDRC AI4D Funding Calls** | IDRC Canada, UK FCDO & Sida | University AI labs, AI4D African Languages Lab, PhD fellowships & responsible AI | Africa & Global South | [idrc-crdi.ca/en/funding](https://idrc-crdi.ca/en/funding) |
| `fund-003` | **LINGUA Africa Open Call** | Masakhane, Gates Foundation, Microsoft AI for Good & Google.org | Data creation, open models/tools & sectoral apps (cash + compute tracks; monitor next round) | Pan-African | [masakhane.io](https://www.masakhane.io/) |
| `fund-004` | **TETFund National Research Fund (NRF)** | TETFund (Federal Govt. of Nigeria) | Multidisciplinary SETI, Humanities & Nigerian language research (Concept Note -> Full Proposal) | Nigerian public tertiary institutions (+ co-investigators) | [nrf.tetfund.gov.ng](https://nrf.tetfund.gov.ng/) |
| `fund-005` | **NCAIR & NITDA AI Fund / Challenge** | NCAIR, NITDA & Google | N-ATLaS multilingual/voice innovation challenges & Nigerian AI startup grant fund | Nigeria | [ncair.nitda.gov.ng](https://ncair.nitda.gov.ng/) |
| `fund-006` | **Grand Challenges Africa / SFA Foundation** | Science for Africa Foundation, Gates & McGovern Foundations | Equitable AI & LLM tools for global health, epidemiology & local-language triage | Africa | [scienceforafrica.foundation](https://scienceforafrica.foundation/) |
| `fund-007` | **Mozilla Technology Fund (MTF)** | Mozilla Foundation | Open-source, transparent, human-scale AI & auditing tools under open licences | Global (open to African teams) | [foundation.mozilla.org](https://foundation.mozilla.org/en/what-we-fund/awards/mozilla-technology-fund-mtf/) |
| `fund-008` | **Deep Learning Indaba Travel & Community Grants** | Deep Learning Indaba & IndabaX Nigeria | Conference financial aid, travel waivers, workshops & community ML challenges | Pan-African researchers & students | [deeplearningindaba.com](https://deeplearningindaba.com/) |

> **Important Verification Note**: Grant call cycles open and close periodically. Always confirm live application deadlines, submission guidelines, and current RFP themes directly on the official funder portals above.

---

## Nigerian Linguistic Landscape & Coverage Matrix

NaijaNLP explicitly tracks both major surveyed languages and severely underrepresented Nigerian languages so the three largest languages are never treated as representative of Nigeria's 500+ living languages (indexed automatically in [`metadata/language-index.json`](metadata/language-index.json) and [`metadata/taxonomy.json`](metadata/taxonomy.json)):

| Language | ISO 639-3 | Survey Papers | Datasets | Tools | Linguistic Resources | Project Ideas | Coverage Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Yorùbá** | `yor` | 94 | 42 | 11 | 9 | 13 | Primary surveyed language |
| **Hausa** | `hau` | 83 | 35 | 7 | 8 | 12 | Primary surveyed language |
| **Igbo** | `ibo` | 78 | 22 | 5 | 6 | 14 | Primary surveyed language |
| **Nigerian Pidgin** | `pcm` | 17 | 6 | 3 | 3 | 7 | Growing coverage (MT, hate speech, sentiment, UD) |
| **Tiv** | `tiv` | 22 | 1 | 0 | 0 | 1 | Survey-documented; acute open dataset gap |
| **Fulfulde** | `fuv` / `ful` | 1 | 1 | 0 | 0 | 1 | Severely underrepresented |
| **Kanuri** | `kau` / `knc` | 1 | 0 | 0 | 0 | 1 | Severely underrepresented |
| **Nupe** | `nup` | 0 | 0 | 0 | 0 | *Open slot* | Tracked in taxonomy for priority submission |
| **Gbagyi** | `gbr` | 0 | 0 | 0 | 0 | *Open slot* | Tracked in taxonomy for priority submission |
| **Ibibio** | `ibb` | 0 | 0 | 0 | 0 | *Open slot* | Tracked in taxonomy for priority submission |
| **Other Nigerian Languages** | `misc` | *Tracked* | *Tracked* | *Tracked* | *Tracked* | 1 | Dedicated expansion slots in [`metadata/taxonomy.json`](metadata/taxonomy.json) |

---

## Running Locally, Validation & Contributing

This repository pairs machine-validated research JSON collections with an interactive Vite + React + TypeScript web hub.

```bash
npm install
npm run validate   # Validates IDs, schemas, URLs, duplicates, and rebuilds metadata/ indexes
npm run dev        # Launches the NaijaNLP Research Hub web interface on http://0.0.0.0:3000
npm run lint       # Type-checks all frontend and hub modules
npm run build      # Builds the production web bundle
```

### Contributing New Resources
1. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`documentation/VALIDATION_AND_QA.md`](documentation/VALIDATION_AND_QA.md).
2. Add or propose an entry using the corresponding schema in [`schemas/`](schemas/README.md) or via [GitHub Issue Templates](.github/ISSUE_TEMPLATE/) (`submit-paper.yml`, `submit-dataset.yml`, `submit-tool-or-project.yml`).
3. New community leads can also be staged in [`metadata/submission-queue.json`](metadata/submission-queue.json) prior to verification.
4. Run `npm run validate` and ensure `0` errors and `0` duplicates before opening a Pull Request ([`PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md)).

---

## Citation & License

If you use this hub or its curated catalogs, please cite the primary survey paper:

```bibtex
@article{inuwa2026naijanlp,
  title   = {NaijaNLP: A Survey of Nigerian Low-Resource Languages},
  author  = {Inuwa-Dutse, Isa},
  journal = {ACM Computing Surveys},
  year    = {2026},
  doi     = {10.1145/3872745},
  url     = {https://dl.acm.org/doi/10.1145/3872745}
}
```

Licensed under the [MIT License](LICENSE.md) — Copyright (c) 2025 Isa Inuwa-Dutse.
