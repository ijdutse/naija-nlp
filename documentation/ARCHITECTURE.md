# Repository Architecture (`documentation/ARCHITECTURE.md`)

## GitHub as Primary Source of Truth
All catalog records live as version-controlled JSON files inside top-level domain directories (`papers/`, `datasets/`, `tools/`, `models/`, `linguistic-resources/`, `benchmarks/`, `communities/`, `initiatives/`, `tutorials/`, `projects/`).

## Stable Identifiers
Every entity uses an immutable prefix ID:
- `pub-XXX`: Research publications
- `ds-XXX`: Datasets and corpora
- `tool-XXX`: Software tools, frameworks, and methodologies
- `model-XXX`: Pretrained models
- `ling-XXX`: Linguistic resources
- `bench-XXX`: Evaluation benchmarks
- `comm-XXX` / `init-XXX` / `fund-XXX`: Communities, initiatives, and research funding calls
- `proj-XXX`: Research project proposals

## Generated Indexes (`metadata/`)
Running `npm run validate` regenerates `master-index.json`, `category-index.json`, `language-index.json`, `theme-index.json`, `project-resource-map.json`, and `qa-report.json` from the canonical domain files.
