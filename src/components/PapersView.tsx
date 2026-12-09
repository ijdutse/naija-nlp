import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Download, Search, X } from 'lucide-react';
import { PUBLICATIONS, PublicationRecord, TAXONOMY } from '../data/hubData';

interface PapersViewProps {
  initialFilters?: { language?: string; theme?: string; query?: string };
}

const PAGE_SIZE = 25;

function buildBibtex(p: PublicationRecord): string {
  const entryType =
    p.publication_type === 'journal_article'
      ? 'article'
      : p.publication_type === 'thesis'
      ? 'phdthesis'
      : p.publication_type === 'preprint'
      ? 'misc'
      : 'inproceedings';

  const firstAuthorToken = (p.authors || 'author')
    .split(',')[0]
    .trim()
    .split(/\s+/)
    .pop()
    ?.toLowerCase()
    .replace(/[^a-z0-9]/g, '') || 'naijanlp';
  const citeKey = `${firstAuthorToken}${p.year || p.year_label.replace(/[^0-9]/g, '') || 'nd'}_${p.id.replace('-', '')}`;

  const lines = [`@${entryType}{${citeKey},`];
  lines.push(`  title     = {${p.title}},`);
  lines.push(`  author    = {${p.authors}},`);
  if (p.year_label) lines.push(`  year      = {${p.year_label}},`);
  if (p.venue && !p.venue.startsWith('Requires')) {
    const venueField = entryType === 'article' ? 'journal' : entryType === 'phdthesis' ? 'school' : 'booktitle';
    lines.push(`  ${venueField.padEnd(9)} = {${p.venue}},`);
  }
  if (p.doi) lines.push(`  doi       = {${p.doi}},`);
  const bestUrl = p.open_access_url || p.publisher_url;
  if (bestUrl) lines.push(`  url       = {${bestUrl}},`);
  lines.push('}');
  return lines.join('\n');
}

export function PapersView({ initialFilters }: PapersViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialFilters?.query ?? '');
  const [selectedLang, setSelectedLang] = useState(initialFilters?.language ?? 'All');
  const [selectedTheme, setSelectedTheme] = useState(initialFilters?.theme ?? 'All');
  const [selectedType, setSelectedType] = useState('All');
  const [onlyNewResource, setOnlyNewResource] = useState(false);
  const [onlyVerifiedLinks, setOnlyVerifiedLinks] = useState(false);
  const [page, setPage] = useState(1);
  const [activePaper, setActivePaper] = useState<PublicationRecord | null>(null);
  const [copiedBib, setCopiedBib] = useState(false);

  useEffect(() => {
    if (initialFilters?.language) setSelectedLang(initialFilters.language);
    if (initialFilters?.theme) setSelectedTheme(initialFilters.theme);
    if (initialFilters?.query !== undefined) setSearchQuery(initialFilters.query);
    setPage(1);
  }, [initialFilters]);

  const languages = useMemo(
    () => [
      'All',
      'Hausa',
      'Yorùbá',
      'Igbo',
      'Nigerian Pidgin',
      'Fulfulde',
      'Kanuri',
      'Tiv',
      'Multilingual / Cross-lingual (incl. Nigerian)',
    ],
    []
  );

  const themes = useMemo(
    () => ['All', ...TAXONOMY.dimensions.research_areas],
    []
  );

  const pubTypes = useMemo(
    () => [
      'All',
      'journal_article',
      'conference_paper',
      'workshop_paper',
      'preprint',
      'thesis',
      'conference_or_journal',
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((p) => {
      if (selectedLang !== 'All') {
        const prefix = selectedLang.toLowerCase().split(' ')[0];
        if (!p.languages.some((l) => l.toLowerCase().includes(prefix))) return false;
      }
      if (selectedTheme !== 'All' && !p.research_themes.includes(selectedTheme)) {
        return false;
      }
      if (selectedType !== 'All' && p.publication_type !== selectedType) {
        return false;
      }
      if (onlyNewResource && !p.introduces_new_resource) return false;
      if (onlyVerifiedLinks && p.verification_status !== 'verified') return false;

      if (q) {
        const hay = `${p.title} ${p.authors} ${p.venue} ${p.year_label} ${p.doi ?? ''} ${p.id}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedLang, selectedTheme, selectedType, onlyNewResource, onlyVerifiedLinks]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section aria-labelledby="papers-catalog-title" className="space-y-8">
      <div className="space-y-2 border-b border-stone-200 pb-6">
        <p className="text-xs uppercase tracking-widest text-stone-500">
          Bibliographic Inventory · papers/papers.json
        </p>
        <h1
          id="papers-catalog-title"
          className="text-3xl font-serif font-medium text-stone-900 tracking-tight"
        >
          Research Publications ({PUBLICATIONS.length})
        </h1>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          Complete bibliography of 314 references from ACM Computing Surveys (DOI 10.1145/3872745)
          plus foundational entries from the NaijaNLP GitHub repository. Missing abstracts or DOIs are
          explicitly flagged rather than fabricated.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-2">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search title, author, DOI, venue, year..."
              aria-label="Search publications"
              className="w-full pl-9 pr-8 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setPage(1);
                }}
                aria-label="Clear publication search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by language"
            value={selectedLang}
            onChange={(e) => {
              setSelectedLang(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md text-stone-800 focus:outline-none focus:border-[#14532D]"
          >
            {languages.map((l) => (
              <option key={l} value={l}>
                Language: {l}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by research theme"
            value={selectedTheme}
            onChange={(e) => {
              setSelectedTheme(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md text-stone-800 focus:outline-none focus:border-[#14532D]"
          >
            {themes.map((t) => (
              <option key={t} value={t}>
                Theme: {t}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <select
              aria-label="Filter by publication type"
              value={selectedType}
              onChange={(e) => {
                setSelectedType(e.target.value);
                setPage(1);
              }}
              className="px-3 py-1.5 bg-[#FBF9F5] border border-stone-200 rounded-md text-stone-700"
            >
              {pubTypes.map((pt) => (
                <option key={pt} value={pt}>
                  Type: {pt.replace(/_/g, ' ')}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-2 text-stone-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyNewResource}
                onChange={(e) => {
                  setOnlyNewResource(e.target.checked);
                  setPage(1);
                }}
                className="accent-[#14532D]"
              />
              Introduces new resource ({PUBLICATIONS.filter((p) => p.introduces_new_resource).length})
            </label>

            <label className="inline-flex items-center gap-2 text-stone-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyVerifiedLinks}
                onChange={(e) => {
                  setOnlyVerifiedLinks(e.target.checked);
                  setPage(1);
                }}
                className="accent-[#14532D]"
              />
              Verified DOI / URL only
            </label>
          </div>

          <div className="flex items-center gap-3 font-mono tabular-nums text-stone-500">
            <span>
              {filtered.length} matching · Page {safePage}/{totalPages}
            </span>
            {(selectedLang !== 'All' ||
              selectedTheme !== 'All' ||
              selectedType !== 'All' ||
              onlyNewResource ||
              onlyVerifiedLinks ||
              searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLang('All');
                  setSelectedTheme('All');
                  setSelectedType('All');
                  setOnlyNewResource(false);
                  setOnlyVerifiedLinks(false);
                  setPage(1);
                }}
                className="font-sans font-semibold text-[#14532D] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="bg-white border border-stone-200 rounded-md divide-y divide-stone-200/80">
        {pageItems.length === 0 ? (
          <div className="p-10 text-center text-sm text-stone-500">
            No publications matched your filter criteria.
          </div>
        ) : (
          pageItems.map((p) => (
            <div
              key={p.id}
              className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FBF9F5] transition-colors"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500">
                  <span>{p.id}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{p.year_label}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-stone-600">{p.languages.join(', ')}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-sans ${
                      p.verification_status === 'verified'
                        ? 'text-[#14532D] font-medium'
                        : 'text-stone-500'
                    }`}
                  >
                    {p.verification_status === 'verified'
                      ? 'Verified link/DOI'
                      : 'Bibliographic record verified (URL pending)'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePaper(p)}
                  className="text-left text-base font-serif font-medium text-stone-900 hover:text-[#14532D] transition-colors cursor-pointer"
                >
                  {p.title}
                </button>

                <p className="text-xs text-stone-600">
                  {p.authors} — <span className="italic">{p.venue}</span>
                </p>

                <p className="text-xs text-stone-500">
                  Themes: {p.research_themes.join(' · ')}
                  {p.introduces_new_resource ? ' · Introduces dataset/resource' : ''}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActivePaper(p)}
                  className="px-3 py-1.5 text-xs font-medium text-stone-700 bg-[#F3EFE7] border border-stone-200 rounded hover:bg-stone-200/70 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Details
                </button>
                {(p.open_access_url || p.publisher_url) && (
                  <a
                    href={p.open_access_url || p.publisher_url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#14532D] bg-white border border-[#14532D]/30 rounded hover:bg-[#14532D] hover:text-[#FBF9F5] transition-colors whitespace-nowrap"
                  >
                    {p.open_access_url ? 'Open Access' : 'DOI / Publisher'}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 text-xs">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((c) => Math.max(1, c - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-stone-200 rounded disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <span className="font-mono tabular-nums text-stone-600">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((c) => Math.min(totalPages, c + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-stone-200 rounded disabled:opacity-40 cursor-pointer"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Publication Detail Modal */}
      {activePaper && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/45"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
        >
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#FBF9F5] border border-stone-200 rounded-md p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-stone-500">
                  {activePaper.id} · {activePaper.source_origin} · Checked {activePaper.last_checked}
                </p>
                <h2
                  id="pub-modal-title"
                  className="text-xl font-serif font-medium text-stone-900"
                >
                  {activePaper.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActivePaper(null)}
                aria-label="Close publication details"
                className="p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="divide-y divide-stone-200 text-xs">
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Authors</dt>
                <dd className="col-span-2 text-stone-900">{activePaper.authors}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Year &amp; Venue</dt>
                <dd className="col-span-2 text-stone-900">
                  {activePaper.year_label} · {activePaper.venue}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">DOI</dt>
                <dd className="col-span-2 font-mono text-stone-900">
                  {activePaper.doi || 'Not present in Crossref reference record'}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Languages</dt>
                <dd className="col-span-2 text-stone-900">{activePaper.languages.join(', ')}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Themes &amp; Tasks</dt>
                <dd className="col-span-2 text-stone-900">
                  {activePaper.research_themes.join(', ')}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Contributions</dt>
                <dd className="col-span-2 text-stone-700 leading-relaxed">
                  {activePaper.main_contributions}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Abstract</dt>
                <dd
                  className={`col-span-2 leading-relaxed ${
                    activePaper.abstract ? 'text-stone-700' : 'text-stone-500 italic'
                  }`}
                >
                  {activePaper.abstract || activePaper.abstract_status}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Survey Citation</dt>
                <dd className="col-span-2 font-mono text-stone-600 leading-relaxed">
                  {activePaper.raw_citation || 'Verified in repository entry'}
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-stone-700">BibTeX Citation</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(buildBibtex(activePaper));
                        setCopiedBib(true);
                        setTimeout(() => setCopiedBib(false), 1800);
                      } catch {
                        setCopiedBib(false);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-stone-800 bg-[#F3EFE7] border border-stone-200 rounded hover:bg-stone-200/80 cursor-pointer"
                  >
                    {copiedBib ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedBib ? 'Copied BibTeX' : 'Copy BibTeX'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([buildBibtex(activePaper) + '\n'], {
                        type: 'application/x-bibtex;charset=utf-8',
                      });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${activePaper.id}.bib`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-stone-800 bg-white border border-stone-200 rounded hover:border-stone-400 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download .bib
                  </button>
                </div>
              </div>
              <pre className="p-3 bg-[#F7F4EE] border border-stone-200 rounded text-[11px] font-mono text-stone-700 overflow-x-auto leading-relaxed">
                {buildBibtex(activePaper)}
              </pre>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {activePaper.publisher_url && (
                <a
                  href={activePaper.publisher_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] rounded-md"
                >
                  Publisher / DOI Record <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {activePaper.open_access_url && (
                <a
                  href={activePaper.open_access_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md"
                >
                  Open-Access Link <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
