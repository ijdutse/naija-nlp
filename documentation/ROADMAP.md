# Development Roadmap (`documentation/ROADMAP.md`)

## Completed Foundation
- Full ingestion and bibliographic structuring of 318 publications (314 ACM survey references + repo entries) and 81 datasets/resources with survey Table 6 quality indicators.
- Multi-dimensional taxonomy covering Nigeria's major and underrepresented languages (Fulfulde, Kanuri, Tiv, Nupe, Gbagyi, Ibibio, Nigerian Pidgin).
- Research Ideas & Project Explorer linking 15 concrete proposals directly to datasets, tools, and literature.
- Automated metadata validation, index generation, and GitHub Actions CI.

## Next Milestones
1. **Live HTTP Link-Health Workflow**: Extend weekly CI action with HTTP status verification and automatic flagging of dead repositories.
2. **Underrepresented Language Seed Cohorts**: Partner with Nigerian universities and AI4D/Lacuna cohorts to populate initial verified datasets for Nupe, Gbagyi, Ibibio, Kanuri, Fulfulde, and Tiv.
3. **Full-Text Abstract & BibTeX Export**: Enrich `abstract` fields via publisher APIs / OpenAlex and add one-click BibTeX citation downloads per paper.
4. **Community Datasheet Audits**: Complete `license` and `annotation_methodology` verification for the 39 `upon_request_or_unknown` survey datasets.
