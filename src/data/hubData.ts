import papersJson from '../../papers/papers.json';
import datasetsJson from '../../datasets/datasets.json';
import toolsJson from '../../tools/tools.json';
import modelsJson from '../../models/models.json';
import linguisticResourcesJson from '../../linguistic-resources/linguistic-resources.json';
import benchmarksJson from '../../benchmarks/benchmarks.json';
import communitiesJson from '../../communities/communities.json';
import initiativesJson from '../../initiatives/initiatives.json';
import fundingCallsJson from '../../initiatives/funding-calls.json';
import tutorialsJson from '../../tutorials/tutorials.json';
import projectsJson from '../../projects/projects.json';
import masterIndexJson from '../../metadata/master-index.json';
import taxonomyJson from '../../metadata/taxonomy.json';
import provenanceJson from '../../metadata/survey-provenance.json';
import qaReportJson from '../../metadata/qa-report.json';
import submissionQueueJson from '../../metadata/submission-queue.json';

import readmeRaw from '../../README.md?raw';
import contributingRaw from '../../CONTRIBUTING.md?raw';
import licenseRaw from '../../LICENSE.md?raw';
import archDocRaw from '../../documentation/ARCHITECTURE.md?raw';
import qaDocRaw from '../../documentation/VALIDATION_AND_QA.md?raw';
import roadmapDocRaw from '../../documentation/ROADMAP.md?raw';

export interface PublicationRecord {
  id: string;
  title: string;
  authors: string;
  year: number | null;
  year_label: string;
  venue: string;
  publication_type: string;
  doi: string | null;
  publisher_url: string | null;
  open_access_url: string | null;
  abstract: string | null;
  abstract_status: string;
  languages: string[];
  nlp_tasks: string[];
  research_themes: string[];
  methodology: string;
  datasets_used_or_introduced: string[];
  tools_models_frameworks: string[];
  main_contributions: string;
  limitations_and_gaps: string;
  introduces_new_resource: boolean;
  included_in_survey: boolean;
  source_origin: string;
  survey_bib_id: string | null;
  survey_sections: string[];
  raw_citation: string;
  verification_status: 'verified' | 'partially_verified' | 'unverified';
  last_checked: string;
}

export interface DatasetRecord {
  id: string;
  name: string;
  description: string;
  languages: string[];
  language_codes_raw: string;
  nlp_tasks: string[];
  modalities: string[];
  size: string;
  data_format: string;
  annotation_methodology: string;
  source_and_collection: string;
  availability: 'publicly_downloadable' | 'upon_request_or_unknown' | 'no_longer_accessible';
  download_url: string | null;
  additional_urls: string[];
  license: string;
  introducing_publication_ids: string[];
  quality_indicators: {
    annotation_reported: string;
    validation_performed: string;
    inter_annotator_agreement: string;
    data_accessibility: string;
  };
  known_limitations: string;
  actively_maintained: boolean | null;
  maintenance_note: string;
  source_origin: string;
  verification_status: 'verified' | 'partially_verified' | 'unverified';
  last_checked: string;
}

export interface ToolRecord {
  id: string;
  name: string;
  resource_category:
    | 'executable_software'
    | 'pretrained_model'
    | 'api_or_service'
    | 'framework'
    | 'conceptual_methodology';
  description: string;
  supported_languages: string[];
  supported_tasks: string[];
  implementation_language: string | null;
  repository_url: string | null;
  documentation_url: string | null;
  license: string;
  installation_instructions: string;
  maintenance_status: string;
  associated_publication_ids: string[];
  practical_applications: string[];
  source_origin: string;
  verification_status: string;
  last_checked: string;
}

export interface ModelRecord {
  id: string;
  name: string;
  architecture: string;
  supported_languages: string[];
  tasks: string[];
  parameters_or_scale: string;
  model_url: string | null;
  associated_publication_id: string | null;
  notes: string;
}

export interface LinguisticResourceRecord {
  id: string;
  name: string;
  resource_type: string;
  languages: string[];
  description: string;
  availability: string;
  url: string | null;
  license: string;
  provenance: string;
  associated_publication_ids: string[];
  verification_status: string;
  last_checked: string;
}

export interface BenchmarkRecord {
  id: string;
  name: string;
  description: string;
  languages: string[];
  tasks: string[];
  url: string | null;
  associated_publication_id: string | null;
  associated_dataset_id: string | null;
}

export interface CommunityRecord {
  id: string;
  name: string;
  entity_type: string;
  description: string;
  website: string | null;
  participation_info: string;
  related_resources?: string[];
  source_origin: string;
  verification_status: string;
  last_checked: string;
}

export interface FundingCallRecord {
  id: string;
  name: string;
  funder_or_consortium: string;
  call_type:
    | 'competitive_grant_portal'
    | 'open_call_program'
    | 'national_research_fund'
    | 'innovation_challenge'
    | 'travel_and_community_grant';
  eligibility_region: string;
  eligible_applicants: string;
  thematic_focus: string[];
  funding_scope: string;
  call_cadence_and_status: string;
  portal_url: string;
  secondary_url: string | null;
  related_project_themes: string[];
  deadline_note: string;
  verification_status: string;
  last_checked: string;
}

export interface TutorialRecord {
  id: string;
  title: string;
  category: string;
  url: string;
  description: string;
  target_audience: string;
  source_origin: string;
  verification_status: string;
  last_checked: string;
}

export interface ProjectIdeaRecord {
  id: string;
  title: string;
  theme: string;
  level: string;
  target_languages: string[];
  research_problem: string;
  motivation_and_significance: string;
  research_questions: string[];
  existing_literature: string;
  identified_research_gap: string;
  gap_certainty: 'established_survey_gap' | 'hypothesis_requiring_investigation';
  potential_methodology: string;
  suggested_datasets_and_tools: string;
  evaluation_metrics: string[];
  expected_contribution: string;
  potential_publication_venues: string[];
  estimated_difficulty: string;
  indicative_duration: string;
  required_expertise: string;
  ethical_considerations: string;
  execution_feasibility: string[];
  linked_resources: {
    paper_ids: string[];
    dataset_ids: string[];
    tool_ids: string[];
    linguistic_resource_ids: string[];
    benchmark_ids: string[];
    tutorial_ids: string[];
  };
}

export const PUBLICATIONS = papersJson as PublicationRecord[];
export const DATASETS = datasetsJson as DatasetRecord[];
export const TOOLS = toolsJson as ToolRecord[];
export const MODELS = modelsJson as ModelRecord[];
export const LINGUISTIC_RESOURCES = linguisticResourcesJson as LinguisticResourceRecord[];
export const BENCHMARKS = benchmarksJson as BenchmarkRecord[];
export const COMMUNITIES = communitiesJson as CommunityRecord[];
export const INITIATIVES = initiativesJson as CommunityRecord[];
export const FUNDING_CALLS = fundingCallsJson as FundingCallRecord[];
export const TUTORIALS = tutorialsJson as TutorialRecord[];
export const PROJECTS = projectsJson as ProjectIdeaRecord[];
export const MASTER_INDEX = masterIndexJson;
export const TAXONOMY = taxonomyJson;
export const SURVEY_PROVENANCE = provenanceJson.survey;
export interface QaReportRecord {
  generated_at: string;
  status: string;
  errors: string[];
  warnings_count: number;
  duplicates_detected: Array<{ type: string; id?: string; collection?: string }>;
  malformed_or_placeholder_urls: Array<{
    collection: string;
    id: string;
    field: string;
    url: string;
  }>;
  broken_dataset_links_documented: Array<{ id: string; name: string }>;
  verification_breakdown: {
    papers: { verified: number; partially_verified: number; unverified: number };
    datasets: { verified: number; partially_verified: number; unverified: number };
  };
  missing_field_summary: Record<string, number>;
}

export const QA_REPORT = qaReportJson as QaReportRecord;
export const SUBMISSION_QUEUE = submissionQueueJson;

export const DOCUMENTATION_FILES = [
  { path: 'README.md', label: 'Hub Front Page (README.md)', content: readmeRaw },
  { path: 'CONTRIBUTING.md', label: 'Contribution Guidelines', content: contributingRaw },
  { path: 'documentation/ARCHITECTURE.md', label: 'Repository Architecture', content: archDocRaw },
  { path: 'documentation/VALIDATION_AND_QA.md', label: 'Validation & QA Rules', content: qaDocRaw },
  { path: 'documentation/ROADMAP.md', label: 'Development Roadmap', content: roadmapDocRaw },
  { path: 'LICENSE.md', label: 'MIT License', content: licenseRaw },
];

export interface RepoFolderDescriptor {
  folder: string;
  title: string;
  summary: string;
  primaryFile: string;
  countLabel: string;
  route: 'papers' | 'datasets' | 'tools-resources' | 'ideas' | 'ecosystem';
  subView?: 'tools' | 'models' | 'linguistic' | 'benchmarks' | 'communities' | 'funding' | 'tutorials' | 'about' | 'qa';
}

export const REPO_FOLDERS: RepoFolderDescriptor[] = [
  {
    folder: 'papers/',
    title: 'Research Publications',
    summary: '314 ACM survey citations + unique repo papers with DOI, themes & gaps.',
    primaryFile: 'papers/papers.json',
    countLabel: `${papersJson.length} records`,
    route: 'papers',
  },
  {
    folder: 'datasets/',
    title: 'Datasets & Corpora',
    summary: 'Survey Tables 1–6 corpora with availability, licence & IAA quality checks.',
    primaryFile: 'datasets/datasets.json',
    countLabel: `${datasetsJson.length} records`,
    route: 'datasets',
  },
  {
    folder: 'tools/',
    title: 'NLP Tools & Frameworks',
    summary: 'Executable software, annotation frameworks, APIs & methodologies.',
    primaryFile: 'tools/tools.json',
    countLabel: `${toolsJson.length} records`,
    route: 'tools-resources',
    subView: 'tools',
  },
  {
    folder: 'models/',
    title: 'Pretrained Models',
    summary: 'AfriBERTa, MasakhaNER XLM-R, NLLB-200, M2M-100, OkwuGbé & ADR.',
    primaryFile: 'models/models.json',
    countLabel: `${modelsJson.length} models`,
    route: 'tools-resources',
    subView: 'models',
  },
  {
    folder: 'linguistic-resources/',
    title: 'Linguistic Resources',
    summary: 'Dictionaries, WordNets, sentiment lexicons, grammars & oral archives.',
    primaryFile: 'linguistic-resources/linguistic-resources.json',
    countLabel: `${linguisticResourcesJson.length} resources`,
    route: 'tools-resources',
    subView: 'linguistic',
  },
  {
    folder: 'benchmarks/',
    title: 'Evaluation Benchmarks',
    summary: 'IrokoBench, MasakhaNER, MasakhaNEWS, NaijaRC, CIRAL & AfroBench.',
    primaryFile: 'benchmarks/benchmarks.json',
    countLabel: `${benchmarksJson.length} suites`,
    route: 'tools-resources',
    subView: 'benchmarks',
  },
  {
    folder: 'projects/',
    title: 'Research Project Ideas',
    summary: 'UG, MSc, PhD, Academic & Industry proposals linked to datasets & tools.',
    primaryFile: 'projects/projects.json',
    countLabel: `${projectsJson.length} proposals`,
    route: 'ideas',
  },
  {
    folder: 'initiatives/',
    title: 'Funding Calls & Initiatives',
    summary: 'Real grant portals (Lacuna, TETFund NRF, IDRC AI4D, LINGUA) & workshops.',
    primaryFile: 'initiatives/funding-calls.json',
    countLabel: `${fundingCallsJson.length} grants · ${initiativesJson.length} initiatives`,
    route: 'ecosystem',
    subView: 'funding',
  },
  {
    folder: 'communities/',
    title: 'Communities & Labs',
    summary: 'Masakhane, HausaNLP, Niger-Volta LTI, AfriHate & university groups.',
    primaryFile: 'communities/communities.json',
    countLabel: `${communitiesJson.length} groups`,
    route: 'ecosystem',
    subView: 'communities',
  },
  {
    folder: 'tutorials/',
    title: 'Tutorials & Starter Guides',
    summary: 'Hands-on African NLP collections, Transformers & Python starter guides.',
    primaryFile: 'tutorials/tutorials.json',
    countLabel: `${tutorialsJson.length} guides`,
    route: 'ecosystem',
    subView: 'tutorials',
  },
  {
    folder: 'metadata/',
    title: 'Taxonomy, Indexes & QA',
    summary: 'Auto-generated language, theme & project maps plus qa-report.json.',
    primaryFile: 'metadata/master-index.json',
    countLabel: '9 metadata files',
    route: 'ecosystem',
    subView: 'qa',
  },
  {
    folder: 'schemas/ & documentation/',
    title: 'Schemas, Governance & CI',
    summary: 'JSON Schemas, architecture docs, roadmap & automated repo validator.',
    primaryFile: 'documentation/ARCHITECTURE.md',
    countLabel: '6 schemas · 4 docs',
    route: 'ecosystem',
    subView: 'about',
  },
];

// Fast lookup maps for resolving project-to-resource links
export const PAPER_BY_ID = new Map(PUBLICATIONS.map((p) => [p.id, p]));
export const DATASET_BY_ID = new Map(DATASETS.map((d) => [d.id, d]));
export const TOOL_BY_ID = new Map(TOOLS.map((t) => [t.id, t]));
export const LING_BY_ID = new Map(LINGUISTIC_RESOURCES.map((l) => [l.id, l]));
export const BENCH_BY_ID = new Map(BENCHMARKS.map((b) => [b.id, b]));
export const TUT_BY_ID = new Map(TUTORIALS.map((t) => [t.id, t]));
