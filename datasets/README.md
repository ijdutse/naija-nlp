# Datasets & Corpora (`datasets/`)

← [Back to Hub Front Page](../README.md)

Structured catalog of **80 datasets and linguistic corpora** for Nigerian low-resource languages, extracted across Tables 1–5 (with Table 6 quality indicators) of *NaijaNLP: A Survey of Nigerian Low-Resource Languages* (DOI `10.1145/3872745`) and the `ijdutse/naija-nlp` repository.

---

## Folder Inventory

| File | Purpose |
| :--- | :--- |
| [`datasets.json`](./datasets.json) | Canonical dataset registry (`80` datasets, schema [`../schemas/dataset.schema.json`](../schemas/dataset.schema.json)) |
| [`multilingual-datasets.md`](./multilingual-datasets.md) | Curated multilingual dataset notes from the original repository |

---

## Accessibility & Verification Summary

| Availability Status | Count | Notes |
| :--- | :---: | :--- |
| `publicly_downloadable` | **41** | Direct repository, Hugging Face, OSF, CLARIN, SADiLaR, or Google Drive link verified |
| `upon_request_or_unknown` | **38** | Described in published literature; direct public link not provided or requires author request |
| `no_longer_accessible` | **1** | Documented broken link (`ds-007`: Tukur et al., 2019a — explicitly preserved for transparency) |

Every entry records Survey Table 6 quality indicators (`annotation_reported`, `validation_performed`, `inter_annotator_agreement`, `data_accessibility`), licence, modalities (`text`, `audio`, `multimodal`), and known limitations.

---

## Featured Publicly Downloadable Nigerian Datasets

| ID | Dataset | Languages | Task / Domain | Download Link |
| :--- | :--- | :--- | :--- | :--- |
| `ds-001` | HESAC (Rakhmanov & Schlippe, 2022) | Hausa | Sentiment Analysis | [GitHub](https://github.com/MrLachin/HESAC) |
| `ds-004` | Hausa Deep Sentiment (Shehu et al., 2024) | Hausa | Sentiment Analysis | [GitHub](https://github.com/harisushehu/Hausa-deep-sentiment-analysis) |
| `ds-005` | hausaBERTdatatrain (Mohammed & Prasad, 2023) | Hausa | Sentiment / Language Modeling | [Hugging Face](https://huggingface.co/datasets/mangaphd/hausaBERTdatatrain) |
| `ds-009` | HausaMT v1.0 (Akinfaderin, 2020) | Hausa, English | Machine Translation | [GitHub](https://github.com/WalePhenomenon/Hausa-NMT) |
| `ds-010` | HaVG (Abdulmumin et al., 2022) | Hausa | Multimodal Visual Grounding | [LINDAT/CLARIN](http://hdl.handle.net/11234/1-4749) |
| `ds-013` | Hausa Corpus (Inuwa-Dutse, 2021) | Hausa | Social Text Corpus | [GitHub](https://github.com/ijdutse/hausa-corpus) |
| `ds-015` | HausaHate (Vargas et al., 2024) | Hausa | Hate Speech Detection | [GitHub](https://github.com/franciellevargas/HausaHate) |
| `ds-016` | HausaSeq2Seq Corpus (Wali & Nisioi, 2026) | Hausa | Text Normalization / Seq2Seq | [GitHub](https://github.com/ahmadmwali/HausaSeq2Seq) |
| `ds-017` | Hausa Sexism Dataset (Muhammad et al., 2025c) | Hausa | Sexism Detection | [GitHub](https://github.com/FatimaMuhammadAdam/Dataset-for-Sexism-Detection-in-Hausa-Language) |
| `ds-032` | Yorùbá Diacritic Restoration (Scannell, 2011) | Yorùbá | Diacritic Restoration | [SourceForge](http://sourceforge.net/projects/lingala/) |

> See all 80 datasets (spanning Yorùbá, Igbo, Nigerian Pidgin, Fulfulde, Tiv, and multilingual African suites such as MasakhaNER, NaijaSenti, AfriQA, and NaijaRC) in [`datasets.json`](./datasets.json).

---

## Contributing a Dataset

Submit via [`.github/ISSUE_TEMPLATE/submit-dataset.yml`](../.github/ISSUE_TEMPLATE/submit-dataset.yml) or add an entry to [`datasets.json`](./datasets.json) following [`../schemas/dataset.schema.json`](../schemas/dataset.schema.json) and run `npm run validate`.
