import fs from 'node:fs';
import path from 'node:path';

const PAPERS_PATH = path.join(process.cwd(), 'papers/papers.json');
const papers = JSON.parse(fs.readFileSync(PAPERS_PATH, 'utf8'));

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function reconstructAbstract(invIndex) {
  if (!invIndex || typeof invIndex !== 'object') return null;
  const words = [];
  for (const [word, positions] of Object.entries(invIndex)) {
    if (!Array.isArray(positions)) continue;
    for (const pos of positions) {
      words[pos] = word;
    }
  }
  const text = words.filter(Boolean).join(' ').trim();
  return text.length > 30 ? text : null;
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'NaijaNLP-Hub/1.0 (mailto:isa.inuwa@fud.edu.ng)',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

const usedDois = new Set(papers.map((p) => (p.doi || '').toLowerCase().trim()).filter(Boolean));

let matchedCount = 0;
let doiAdded = 0;
let oaAdded = 0;
let abstractAdded = 0;

const targets = papers.filter(
  (p) => !p.doi || !p.open_access_url || !p.abstract
);

console.log(`Checking ${targets.length} papers via OpenAlex API...`);

const CONCURRENCY = 5;
let cursor = 0;

async function worker() {
  while (cursor < targets.length) {
    const p = targets[cursor++];
    let work = null;

    if (p.doi) {
      work = await fetchJson(
        `https://api.openalex.org/works/https://doi.org/${encodeURIComponent(p.doi)}?mailto=isa.inuwa@fud.edu.ng`
      );
    }

    if (!work && p.title && p.title.length >= 12) {
      const searchUrl = `https://api.openalex.org/works?search=${encodeURIComponent(p.title)}&per-page=5&mailto=isa.inuwa@fud.edu.ng`;
      const data = await fetchJson(searchUrl);
      const targetNorm = norm(p.title);
      if (data && Array.isArray(data.results)) {
        work = data.results.find((w) => {
          if (!w.title) return false;
          const wNorm = norm(w.title);
          if (wNorm !== targetNorm) return false;
          if (p.year && w.publication_year && Math.abs(w.publication_year - p.year) > 1) {
            return false;
          }
          return true;
        });
      }
    }

    if (!work) continue;
    matchedCount += 1;

    if (!p.doi && work.doi) {
      const cleanDoi = work.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').trim();
      const lower = cleanDoi.toLowerCase();
      if (cleanDoi && !usedDois.has(lower)) {
        p.doi = cleanDoi;
        usedDois.add(lower);
        doiAdded += 1;
        if (!p.publisher_url) {
          p.publisher_url = `https://doi.org/${cleanDoi}`;
        }
      }
    }

    if (!p.open_access_url) {
      const oaUrl =
        work.open_access?.oa_url ||
        work.best_oa_location?.pdf_url ||
        work.best_oa_location?.landing_page_url ||
        null;
      if (oaUrl && /^https?:\/\//i.test(oaUrl)) {
        p.open_access_url = oaUrl;
        oaAdded += 1;
      }
    }

    if (!p.abstract && work.abstract_inverted_index) {
      const abs = reconstructAbstract(work.abstract_inverted_index);
      if (abs) {
        p.abstract = abs;
        p.abstract_status = 'verified_openalex';
        abstractAdded += 1;
      }
    }

    if (p.doi || p.publisher_url || p.open_access_url) {
      p.verification_status = 'verified';
      p.last_checked = '2026-12-08';
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

fs.writeFileSync(PAPERS_PATH, JSON.stringify(papers, null, 2) + '\n', 'utf8');
console.log(
  JSON.stringify(
    {
      matched_in_openalex: matchedCount,
      new_dois_added: doiAdded,
      new_open_access_urls_added: oaAdded,
      new_abstracts_added: abstractAdded,
      total_verified_papers: papers.filter((p) => p.verification_status === 'verified').length,
      total_with_abstract: papers.filter((p) => Boolean(p.abstract)).length,
    },
    null,
    2
  )
);
