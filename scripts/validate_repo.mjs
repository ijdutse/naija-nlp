import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function readJson(relPath) {
  const full = path.join(ROOT, relPath);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

function writeJson(relPath, data) {
  const full = path.join(ROOT, relPath);
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function isValidUrl(u) {
  if (!u) return true;
  if (u.includes('...')) return false;
  try {
    const parsed = new URL(u);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const papers = readJson('papers/papers.json');
const datasets = readJson('datasets/datasets.json');
const tools = readJson('tools/tools.json');
const models = readJson('models/models.json');
const linguisticResources = readJson('linguistic-resources/linguistic-resources.json');
const benchmarks = readJson('benchmarks/benchmarks.json');
const communities = readJson('communities/communities.json');
const initiatives = readJson('initiatives/initiatives.json');
const fundingCalls = readJson('initiatives/funding-calls.json');
const tutorials = readJson('tutorials/tutorials.json');
const projects = readJson('projects/projects.json');
const submissionQueue = readJson('metadata/submission-queue.json');

const errors = [];
const warnings = [];
const duplicates = [];
const malformedOrPlaceholderUrls = [];
const missingFieldSummary = {};

// 1. Check ID uniqueness across all collections
const allIds = new Set();
const collections = [
  ['papers', papers, ['id', 'title', 'authors', 'year_label', 'languages', 'research_themes', 'verification_status']],
  ['datasets', datasets, ['id', 'name', 'description', 'languages', 'nlp_tasks', 'modalities', 'availability', 'license']],
  ['tools', tools, ['id', 'name', 'resource_category', 'description', 'supported_languages', 'supported_tasks']],
  ['models', models, ['id', 'name', 'architecture', 'supported_languages', 'tasks']],
  ['linguistic-resources', linguisticResources, ['id', 'name', 'resource_type', 'languages', 'description', 'availability']],
  ['benchmarks', benchmarks, ['id', 'name', 'description', 'languages', 'tasks']],
  ['communities', communities, ['id', 'name', 'entity_type', 'description']],
  ['initiatives', initiatives, ['id', 'name', 'entity_type', 'description']],
  ['funding-calls', fundingCalls, ['id', 'name', 'funder_or_consortium', 'call_type', 'eligibility_region', 'portal_url']],
  ['tutorials', tutorials, ['id', 'title', 'category', 'url']],
  ['projects', projects, ['id', 'title', 'theme', 'level', 'target_languages', 'gap_certainty', 'linked_resources']],
];

for (const [colName, items, requiredFields] of collections) {
  missingFieldSummary[colName] = 0;
  const seenTitleNorm = new Map();

  for (const item of items) {
    if (!item.id) {
      errors.push(`${colName}: entry missing id`);
    } else if (allIds.has(item.id)) {
      errors.push(`Duplicate ID across repository: ${item.id}`);
      duplicates.push({ type: 'id', id: item.id, collection: colName });
    } else {
      allIds.add(item.id);
    }

    for (const field of requiredFields) {
      const val = item[field];
      if (val === undefined || val === null || val === '' || (Array.isArray(val) && val.length === 0)) {
        missingFieldSummary[colName] += 1;
        warnings.push(`${colName}:${item.id} missing required field '${field}'`);
      }
    }

    const label = item.title || item.name;
    const nl = norm(label);
    if (nl.length > 8) {
      if (seenTitleNorm.has(nl)) {
        duplicates.push({
          type: 'title_or_name',
          collection: colName,
          first_id: seenTitleNorm.get(nl),
          duplicate_id: item.id,
          label,
        });
      } else {
        seenTitleNorm.set(nl, item.id);
      }
    }

    for (const urlField of ['publisher_url', 'open_access_url', 'download_url', 'repository_url', 'documentation_url', 'model_url', 'url', 'website', 'portal_url', 'secondary_url']) {
      if (item[urlField] && !isValidUrl(item[urlField])) {
        malformedOrPlaceholderUrls.push({
          collection: colName,
          id: item.id,
          field: urlField,
          url: item[urlField],
        });
      }
    }
  }
}

// 2. Check duplicate DOIs in papers
const seenDois = new Map();
for (const p of papers) {
  if (p.doi) {
    const d = p.doi.toLowerCase().trim();
    if (seenDois.has(d)) {
      duplicates.push({ type: 'doi', doi: d, first_id: seenDois.get(d), duplicate_id: p.id });
    } else {
      seenDois.set(d, p.id);
    }
  }
}

// 3. Check referential integrity of project linked_resources
const idSets = {
  paper_ids: new Set(papers.map((x) => x.id)),
  dataset_ids: new Set(datasets.map((x) => x.id)),
  tool_ids: new Set(tools.map((x) => x.id)),
  linguistic_resource_ids: new Set(linguisticResources.map((x) => x.id)),
  benchmark_ids: new Set(benchmarks.map((x) => x.id)),
  tutorial_ids: new Set(tutorials.map((x) => x.id)),
};

for (const proj of projects) {
  for (const [key, validSet] of Object.entries(idSets)) {
    for (const refId of proj.linked_resources?.[key] || []) {
      if (!validSet.has(refId)) {
        errors.push(`Project ${proj.id} references missing ${key}: ${refId}`);
      }
    }
  }
}

// 4. Generate Master, Category, Language, Theme, and Project-Resource indexes
const nowDate = '2026-12-08';

const masterIndex = {
  generated_at: nowDate,
  counts: {
    publications: papers.length,
    survey_publications: papers.filter((p) => p.included_in_survey).length,
    datasets: datasets.length,
    publicly_downloadable_datasets: datasets.filter((d) => d.availability === 'publicly_downloadable').length,
    tools: tools.length,
    models: models.length,
    linguistic_resources: linguisticResources.length,
    benchmarks: benchmarks.length,
    communities: communities.length,
    initiatives: initiatives.length,
    funding_calls: fundingCalls.length,
    tutorials: tutorials.length,
    research_projects: projects.length,
    pending_review_submissions: submissionQueue.filter((s) => s.review_status === 'pending_review').length,
  },
  collections: {
    papers: 'papers/papers.json',
    datasets: 'datasets/datasets.json',
    tools: 'tools/tools.json',
    models: 'models/models.json',
    linguistic_resources: 'linguistic-resources/linguistic-resources.json',
    benchmarks: 'benchmarks/benchmarks.json',
    communities: 'communities/communities.json',
    initiatives: 'initiatives/initiatives.json',
    funding_calls: 'initiatives/funding-calls.json',
    tutorials: 'tutorials/tutorials.json',
    projects: 'projects/projects.json',
  },
};

const categoryIndex = {
  generated_at: nowDate,
  publication_types: {},
  tool_categories: {},
  linguistic_resource_types: {},
  dataset_availability: {},
  project_levels: {},
};

for (const p of papers) {
  categoryIndex.publication_types[p.publication_type] = (categoryIndex.publication_types[p.publication_type] || 0) + 1;
}
for (const t of tools) {
  categoryIndex.tool_categories[t.resource_category] = (categoryIndex.tool_categories[t.resource_category] || 0) + 1;
}
for (const l of linguisticResources) {
  categoryIndex.linguistic_resource_types[l.resource_type] = (categoryIndex.linguistic_resource_types[l.resource_type] || 0) + 1;
}
for (const d of datasets) {
  categoryIndex.dataset_availability[d.availability] = (categoryIndex.dataset_availability[d.availability] || 0) + 1;
}
for (const pr of projects) {
  categoryIndex.project_levels[pr.level] = (categoryIndex.project_levels[pr.level] || 0) + 1;
}

const languageIndex = { generated_at: nowDate, by_language: {} };
function addLang(lang, bucket, id) {
  if (!languageIndex.by_language[lang]) {
    languageIndex.by_language[lang] = {
      papers: [],
      datasets: [],
      tools: [],
      linguistic_resources: [],
      projects: [],
    };
  }
  if (!languageIndex.by_language[lang][bucket].includes(id)) {
    languageIndex.by_language[lang][bucket].push(id);
  }
}

for (const p of papers) for (const l of p.languages) addLang(l, 'papers', p.id);
for (const d of datasets) for (const l of d.languages) addLang(l, 'datasets', d.id);
for (const t of tools) for (const l of t.supported_languages) addLang(l, 'tools', t.id);
for (const lr of linguisticResources) for (const l of lr.languages) addLang(l, 'linguistic_resources', lr.id);
for (const pr of projects) for (const l of pr.target_languages) addLang(l, 'projects', pr.id);

const themeIndex = { generated_at: nowDate, publication_themes: {}, project_themes: {} };
for (const p of papers) {
  for (const th of p.research_themes) {
    if (!themeIndex.publication_themes[th]) themeIndex.publication_themes[th] = [];
    themeIndex.publication_themes[th].push(p.id);
  }
}
for (const pr of projects) {
  if (!themeIndex.project_themes[pr.theme]) themeIndex.project_themes[pr.theme] = [];
  themeIndex.project_themes[pr.theme].push(pr.id);
}

const projectResourceMap = {
  generated_at: nowDate,
  mappings: projects.map((pr) => ({
    project_id: pr.id,
    title: pr.title,
    level: pr.level,
    theme: pr.theme,
    linked_resources: pr.linked_resources,
  })),
};

const qaReport = {
  generated_at: nowDate,
  status: errors.length === 0 ? 'passed' : 'failed',
  errors,
  warnings_count: warnings.length,
  duplicates_detected: duplicates,
  malformed_or_placeholder_urls: malformedOrPlaceholderUrls,
  broken_dataset_links_documented: datasets.filter((d) => d.availability === 'no_longer_accessible').map((d) => ({ id: d.id, name: d.name })),
  verification_breakdown: {
    papers: {
      verified: papers.filter((p) => p.verification_status === 'verified').length,
      partially_verified: papers.filter((p) => p.verification_status === 'partially_verified').length,
      unverified: papers.filter((p) => p.verification_status === 'unverified').length,
    },
    datasets: {
      verified: datasets.filter((d) => d.verification_status === 'verified').length,
      partially_verified: datasets.filter((d) => d.verification_status === 'partially_verified').length,
      unverified: datasets.filter((d) => d.verification_status === 'unverified').length,
    },
  },
  missing_field_summary: missingFieldSummary,
};

writeJson('metadata/master-index.json', masterIndex);
writeJson('metadata/category-index.json', categoryIndex);
writeJson('metadata/language-index.json', languageIndex);
writeJson('metadata/theme-index.json', themeIndex);
writeJson('metadata/project-resource-map.json', projectResourceMap);
writeJson('metadata/qa-report.json', qaReport);

console.log('QA Validation Status:', qaReport.status);
console.log('Total Indexed Counts:', JSON.stringify(masterIndex.counts));
console.log('Duplicates:', duplicates.length, '| Malformed/Placeholder URLs:', malformedOrPlaceholderUrls.length);
if (errors.length > 0) {
  console.error('Errors:', errors);
  process.exit(1);
}
