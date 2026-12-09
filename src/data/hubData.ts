import papersJson from '../../papers/papers.json';
import datasetsJson from '../../datasets/datasets.json';
import toolsJson from '../../tools/tools.json';
import modelsJson from '../../models/models.json';
import linguisticResourcesJson from '../../linguistic-resources/linguistic-resources.json';
import benchmarksJson from '../../benchmarks/benchmarks.json';
import communitiesJson from '../../communities/communities.json';
import initiativesJson from '../../initiatives/initiatives.json';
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
export const TUTORIALS = tutorialsJson as TutorialRecord[];
export const PROJECTS = projectsJson as ProjectIdeaRecord[];
export const MASTER_INDEX = masterIndexJson;
export const TAXONOMY = taxonomyJson;
export const SURVEY_PROVENANCE = provenanceJson.survey;
export const QA_REPORT = qaReportJson;
export const SUBMISSION_QUEUE = submissionQueueJson;

export const DOCUMENTATION_FILES = [
  { path: 'README.md', label: 'Hub Front Page (README.md)', content: readmeRaw },
  { path: 'CONTRIBUTING.md', label: 'Contribution Guidelines', content: contributingRaw },
  { path: 'documentation/ARCHITECTURE.md', label: 'Repository Architecture', content: archDocRaw },
  { path: 'documentation/VALIDATION_AND_QA.md', label: 'Validation & QA Rules', content: qaDocRaw },
  { path: 'documentation/ROADMAP.md', label: 'Development Roadmap', content: roadmapDocRaw },
  { path: 'LICENSE.md', label: 'MIT License', content: licenseRaw },
];

// Fast lookup maps for resolving project-to-resource links
export const PAPER_BY_ID = new Map(PUBLICATIONS.map((p) => [p.id, p]));
export const DATASET_BY_ID = new Map(DATASETS.map((d) => [d.id, d]));
export const TOOL_BY_ID = new Map(TOOLS.map((t) => [t.id, t]));
export const LING_BY_ID = new Map(LINGUISTIC_RESOURCES.map((l) => [l.id, l]));
export const BENCH_BY_ID = new Map(BENCHMARKS.map((b) => [b.id, b]));
export const TUT_BY_ID = new Map(TUTORIALS.map((t) => [t.id, t]));
