import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const TARGET_FILES = [
  { collection: 'datasets', file: 'datasets/datasets.json', fields: ['download_url'] },
  { collection: 'tools', file: 'tools/tools.json', fields: ['repository_url', 'documentation_url'] },
  { collection: 'models', file: 'models/models.json', fields: ['model_url'] },
  { collection: 'linguistic-resources', file: 'linguistic-resources/linguistic-resources.json', fields: ['url'] },
  { collection: 'benchmarks', file: 'benchmarks/benchmarks.json', fields: ['url'] },
  { collection: 'tutorials', file: 'tutorials/tutorials.json', fields: ['url'] },
  { collection: 'communities', file: 'communities/communities.json', fields: ['website'] },
  { collection: 'initiatives', file: 'initiatives/initiatives.json', fields: ['website'] },
  { collection: 'funding-calls', file: 'initiatives/funding-calls.json', fields: ['portal_url', 'secondary_url'] },
];

const entries = [];
for (const target of TARGET_FILES) {
  const items = JSON.parse(fs.readFileSync(path.join(ROOT, target.file), 'utf8'));
  for (const item of items) {
    for (const field of target.fields) {
      const url = item[field];
      if (url && /^https?:\/\//i.test(url)) {
        entries.push({
          collection: target.collection,
          id: item.id,
          label: item.name || item.title,
          field,
          url,
        });
      }
    }
  }
}

async function probe(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    let res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'NaijaNLP-LinkHealth/1.0' },
    });
    if (res.status === 405 || res.status === 403 || res.status === 400) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NaijaNLP-LinkHealth/1.0)' },
      });
    }
    return { status: res.status, ok: res.ok };
  } catch (err) {
    return { status: 0, ok: false, error: err?.name || 'fetch_error' };
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
let idx = 0;
const CONCURRENCY = 5;

async function worker() {
  while (idx < entries.length) {
    const entry = entries[idx++];
    const outcome = await probe(entry.url);
    results.push({ ...entry, ...outcome });
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

const reachable = results.filter((r) => r.ok).length;
const botProtected = results.filter((r) => !r.ok && (r.status === 403 || r.status === 429)).length;
const failing = results.filter((r) => !r.ok && r.status !== 403 && r.status !== 429);

const report = {
  checked_at: new Date().toISOString().slice(0, 10),
  total_urls_checked: results.length,
  reachable_2xx_3xx: reachable,
  bot_protected_403_429: botProtected,
  unreachable_or_404_count: failing.length,
  unreachable_or_404: failing,
};

fs.writeFileSync(
  path.join(ROOT, 'metadata/link-health-report.json'),
  JSON.stringify(report, null, 2) + '\n',
  'utf8'
);

console.log(
  `Link Health Check: ${reachable}/${results.length} reachable | ${botProtected} bot-protected (403/429) | ${failing.length} unreachable/404`
);
