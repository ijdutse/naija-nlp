# JSON Schemas (`schemas/`)

← [Back to Hub Front Page](../README.md)

Formal JSON Schema definitions enforcing consistent structure, provenance tracking, verification flags, and cross-collection linking across NaijaNLP.

---

## Schema Inventory (`6` Files)

| Schema File | Validated Collection | Stable ID Prefix |
| :--- | :--- | :--- |
| [`publication.schema.json`](./publication.schema.json) | [`../papers/papers.json`](../papers/papers.json) | `pub-XXX` |
| [`dataset.schema.json`](./dataset.schema.json) | [`../datasets/datasets.json`](../datasets/datasets.json) | `ds-XXX` |
| [`tool.schema.json`](./tool.schema.json) | [`../tools/tools.json`](../tools/tools.json) | `tool-XXX` |
| [`linguistic-resource.schema.json`](./linguistic-resource.schema.json) | [`../linguistic-resources/linguistic-resources.json`](../linguistic-resources/linguistic-resources.json) | `ling-XXX` |
| [`project-idea.schema.json`](./project-idea.schema.json) | [`../projects/projects.json`](../projects/projects.json) | `proj-XXX` |
| [`community.schema.json`](./community.schema.json) | [`../communities/communities.json`](../communities/communities.json) & [`../initiatives/initiatives.json`](../initiatives/initiatives.json) | `comm-XXX` / `init-XXX` |

> Automated checks are executed via [`../scripts/validate_repo.mjs`](../scripts/validate_repo.mjs) (`npm run validate`). See [`../metadata/README.md`](../metadata/README.md) for generated index outputs.
