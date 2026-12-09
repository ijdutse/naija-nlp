import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Search } from 'lucide-react';
import {
  DATASETS,
  FUNDING_CALLS,
  MASTER_INDEX,
  PROJECTS,
  PUBLICATIONS,
  REPO_FOLDERS,
  SURVEY_PROVENANCE,
  TAXONOMY,
} from '../data/hubData';
import { PrimaryRoute, SubView } from './Header';

interface HomeViewProps {
  onNavigate: (
    route: PrimaryRoute,
    subView?: SubView,
    filters?: { language?: string; theme?: string; query?: string }
  ) => void;
  onOpenContribute: () => void;
}

export function HomeView({ onNavigate, onOpenContribute }: HomeViewProps) {
  const [globalQuery, setGlobalQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (q.length < 2) return null;

    const matchedPapers = PUBLICATIONS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.authors.toLowerCase().includes(q) ||
        p.languages.some((l) => l.toLowerCase().includes(q))
    ).slice(0, 4);

    const matchedDatasets = DATASETS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.languages.some((l) => l.toLowerCase().includes(q))
    ).slice(0, 4);

    const matchedProjects = PROJECTS.filter(
      (pr) =>
        pr.title.toLowerCase().includes(q) ||
        pr.theme.toLowerCase().includes(q) ||
        pr.target_languages.some((l) => l.toLowerCase().includes(q))
    ).slice(0, 3);

    return { matchedPapers, matchedDatasets, matchedProjects };
  }, [globalQuery]);

  const featuredPapers = useMemo(
    () =>
      PUBLICATIONS.filter(
        (p) => p.doi === '10.1145/3872745' || p.introduces_new_resource && p.verification_status === 'verified'
      ).slice(0, 4),
    []
  );

  const featuredDatasets = useMemo(
    () =>
      DATASETS.filter(
        (d) =>
          d.availability === 'publicly_downloadable' &&
          d.quality_indicators.annotation_reported === 'rigorous'
      ).slice(0, 4),
    []
  );

  const featuredIdeas = PROJECTS.slice(0, 3);

  const languageStats = useMemo(() => {
    return TAXONOMY.dimensions.languages.map((lang) => {
      const pubCount = PUBLICATIONS.filter((p) =>
        p.languages.some((l) => l.toLowerCase().includes(lang.name.toLowerCase().split(' ')[0]))
      ).length;
      const dsCount = DATASETS.filter((d) =>
        d.languages.some((l) => l.toLowerCase().includes(lang.name.toLowerCase().split(' ')[0]))
      ).length;
      return { ...lang, pubCount, dsCount };
    });
  }, []);

  const topThemes = useMemo(() => {
    return TAXONOMY.dimensions.research_areas.slice(0, 12).map((area) => ({
      name: area,
      count: PUBLICATIONS.filter((p) => p.research_themes.includes(area)).length,
    }));
  }, []);

  const acmVersion = SURVEY_PROVENANCE.versions_examined[0];
  const arxivVersion = SURVEY_PROVENANCE.versions_examined[1];

  return (
    <div className="space-y-16">
      {/* Institutional Hero & Global Search */}
      <section aria-labelledby="hub-hero-title" className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-widest text-stone-500">
                ACM Computing Surveys · DOI {acmVersion.doi} · Open Research Hub
              </p>
              <h1
                id="hub-hero-title"
                className="text-4xl sm:text-5xl font-serif font-medium text-stone-900 tracking-tight leading-[1.12] max-w-3xl [text-wrap:balance]"
              >
                Nigerian Low-Resource NLP Research &amp; Resources Hub
              </h1>
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
                A structured, verified, and community-governed knowledge base grounded in{' '}
                <span className="text-stone-900 font-medium">
                  NaijaNLP: A Survey of Nigerian Low-Resource Languages
                </span>{' '}
                by {SURVEY_PROVENANCE.author} ({SURVEY_PROVENANCE.affiliation}).
              </p>
            </div>

            {/* Global Hub Search */}
            <div className="relative max-w-2xl">
              <Search
                className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search 317 papers, 80 datasets, models, languages (e.g. Hausa, Kanuri, ASR)..."
                aria-label="Search across all NaijaNLP resources"
                className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#14532D]"
              />

              {searchResults && (
                <div className="mt-2 bg-white border border-stone-200 rounded-md p-4 space-y-4 shadow-md">
                  <div className="flex items-center justify-between text-xs text-stone-500 border-b border-stone-200 pb-2">
                    <span>Quick Results for &ldquo;{globalQuery}&rdquo;</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('papers', undefined, { query: globalQuery })}
                      className="font-semibold text-[#14532D] hover:underline cursor-pointer"
                    >
                      Search full papers catalog
                    </button>
                  </div>

                  {searchResults.matchedPapers.length === 0 &&
                  searchResults.matchedDatasets.length === 0 &&
                  searchResults.matchedProjects.length === 0 ? (
                    <p className="text-xs text-stone-500">No matching records found.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="space-y-1.5">
                        <p className="font-semibold text-stone-800">Publications</p>
                        {searchResults.matchedPapers.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => onNavigate('papers', undefined, { query: p.title })}
                            className="block text-left text-stone-600 hover:text-[#14532D] truncate w-full cursor-pointer"
                          >
                            {p.title}
                          </button>
                        ))}
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-semibold text-stone-800">Datasets</p>
                        {searchResults.matchedDatasets.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => onNavigate('datasets', undefined, { query: d.name })}
                            className="block text-left text-stone-600 hover:text-[#14532D] truncate w-full cursor-pointer"
                          >
                            {d.name}
                          </button>
                        ))}
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-semibold text-stone-800">Research Ideas</p>
                        {searchResults.matchedProjects.map((pr) => (
                          <button
                            key={pr.id}
                            type="button"
                            onClick={() => onNavigate('ideas', undefined, { query: pr.title })}
                            className="block text-left text-stone-600 hover:text-[#14532D] truncate w-full cursor-pointer"
                          >
                            {pr.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={acmVersion.publisher_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                ACM Computing Surveys (DOI)
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={arxivVersion.open_access_pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-stone-800 bg-white border border-stone-300 rounded-md hover:border-stone-500 transition-colors whitespace-nowrap shrink-0"
              >
                Open-Access arXiv v3 PDF
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('ideas')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-stone-800 bg-[#F3EFE7] border border-stone-200 rounded-md hover:bg-stone-200/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Research Ideas Explorer
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Primary Source Provenance Panel */}
          <aside className="lg:col-span-4 bg-[#F7F4EE] border border-stone-200 rounded-md p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-widest text-stone-500">
                Primary Survey Provenance
              </p>
              <dl className="divide-y divide-stone-200 text-xs">
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-stone-500">Published Record</dt>
                  <dd className="font-medium text-stone-900 text-right">
                    ACM Comput. Surv. ({acmVersion.published_online})
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-stone-500">Preprint Version</dt>
                  <dd className="font-medium text-stone-900 text-right">
                    arXiv:2502.19784v3 ({arxivVersion.last_revised_v3})
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-stone-500">Reviewed Studies</dt>
                  <dd className="font-mono tabular-nums text-stone-900">
                    293 studies · 314 references
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-stone-500">Novel Resource Rate</dt>
                  <dd className="font-mono tabular-nums text-stone-900">
                    27.6% (~81 resources)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-stone-500">Last Verified</dt>
                  <dd className="font-mono tabular-nums text-stone-900">
                    {SURVEY_PROVENANCE.last_verified_date}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-stone-200 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('ecosystem', 'about')}
                className="font-semibold text-[#14532D] hover:underline cursor-pointer"
              >
                View QA &amp; Methodology
              </button>
              <button
                type="button"
                onClick={onOpenContribute}
                className="font-medium text-stone-700 hover:text-stone-900 cursor-pointer"
              >
                Submit Resource
              </button>
            </div>
          </aside>
        </div>

        {/* Verified Resource Counts Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-stone-200 rounded-md bg-white divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
          {[
            { label: 'Publications', value: MASTER_INDEX.counts.publications, route: 'papers' as PrimaryRoute },
            { label: 'Datasets', value: MASTER_INDEX.counts.datasets, route: 'datasets' as PrimaryRoute },
            { label: 'Tools & Models', value: MASTER_INDEX.counts.tools + MASTER_INDEX.counts.models, route: 'tools-resources' as PrimaryRoute, sub: 'tools' as SubView },
            { label: 'Linguistic Resources', value: MASTER_INDEX.counts.linguistic_resources, route: 'tools-resources' as PrimaryRoute, sub: 'linguistic' as SubView },
            { label: 'Research Ideas', value: MASTER_INDEX.counts.research_projects, route: 'ideas' as PrimaryRoute },
            { label: 'Communities & Labs', value: MASTER_INDEX.counts.communities + MASTER_INDEX.counts.initiatives, route: 'ecosystem' as PrimaryRoute, sub: 'communities' as SubView },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.route, item.sub)}
              className="p-5 text-left hover:bg-[#F7F4EE] transition-colors space-y-1 cursor-pointer"
            >
              <p className="text-2xl font-serif font-medium text-stone-900 tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-stone-500">{item.label}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Language-Based Exploration */}
      <section aria-labelledby="lang-explore-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-stone-500">
              Nigerian Linguistic Landscape
            </p>
            <h2
              id="lang-explore-heading"
              className="text-2xl font-serif font-medium text-stone-900"
            >
              Explore by Language
            </h2>
          </div>
          <p className="text-xs text-stone-500 max-w-md">
            Tracking both major surveyed languages and severely underrepresented Nigerian languages with active expansion slots.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {languageStats.slice(0, 10).map((lang) => (
            <button
              key={lang.name}
              type="button"
              onClick={() => onNavigate('papers', undefined, { language: lang.name })}
              className="text-left bg-white border border-stone-200 rounded-md p-4 hover:border-stone-400 transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-serif font-medium text-stone-900">
                  {lang.name}
                </h3>
                <span className="text-xs font-mono text-stone-400">{lang.iso_639_3}</span>
              </div>
              <p className="text-xs text-stone-500 line-clamp-2">{lang.survey_status}</p>
              <div className="pt-1 flex items-center gap-2 text-xs font-mono tabular-nums text-stone-700">
                <span>{lang.pubCount} papers</span>
                <span aria-hidden="true">·</span>
                <span>{lang.dsCount} datasets</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Research-Theme Exploration */}
      <section aria-labelledby="theme-explore-heading" className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-stone-500">
              Taxonomy Index
            </p>
            <h2
              id="theme-explore-heading"
              className="text-2xl font-serif font-medium text-stone-900"
            >
              Explore by Research Theme
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('papers')}
            className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
          >
            View all themes
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {topThemes.map((th) => (
            <button
              key={th.name}
              type="button"
              onClick={() => onNavigate('papers', undefined, { theme: th.name })}
              className="px-4 py-3 bg-white border border-stone-200 rounded-md flex items-center justify-between gap-3 text-left hover:border-[#14532D] transition-colors cursor-pointer"
            >
              <span className="text-xs font-medium text-stone-800 truncate">
                {th.name}
              </span>
              <span className="text-xs font-mono tabular-nums text-stone-500 shrink-0">
                {th.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Research, Datasets & Project Ideas */}
      <section aria-labelledby="featured-triad-heading" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-stone-200 rounded-md p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <h2 id="featured-triad-heading" className="text-lg font-serif font-medium text-stone-900">
              Featured Research
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('papers')}
              className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
            >
              All Papers
            </button>
          </div>
          <div className="divide-y divide-stone-200/80">
            {featuredPapers.map((p) => (
              <div key={p.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <button
                  type="button"
                  onClick={() => onNavigate('papers', undefined, { query: p.title })}
                  className="text-left text-sm font-medium text-stone-900 hover:text-[#14532D] leading-snug cursor-pointer"
                >
                  {p.title}
                </button>
                <p className="text-xs text-stone-500">
                  {p.year_label} · {p.languages.slice(0, 2).join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-md p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <h2 className="text-lg font-serif font-medium text-stone-900">
              Verified Datasets
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('datasets')}
              className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
            >
              All Datasets
            </button>
          </div>
          <div className="divide-y divide-stone-200/80">
            {featuredDatasets.map((d) => (
              <div key={d.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <a
                  href={d.download_url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-stone-900 hover:text-[#14532D] inline-flex items-start gap-1 leading-snug"
                >
                  <span>{d.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-stone-400" aria-hidden="true" />
                </a>
                <p className="text-xs text-stone-500">
                  {d.languages.slice(0, 3).join(', ')} · {d.modalities.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-md p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <h2 className="text-lg font-serif font-medium text-stone-900">
              Featured Research Ideas
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('ideas')}
              className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
            >
              Explorer
            </button>
          </div>
          <div className="divide-y divide-stone-200/80">
            {featuredIdeas.map((pr) => (
              <div key={pr.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <button
                  type="button"
                  onClick={() => onNavigate('ideas', undefined, { query: pr.title })}
                  className="text-left text-sm font-medium text-stone-900 hover:text-[#14532D] leading-snug cursor-pointer"
                >
                  {pr.title}
                </button>
                <p className="text-xs text-stone-500">
                  {pr.level} · {pr.theme} · {pr.target_languages.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Funding & Grant Calls Preview */}
      <section aria-labelledby="funding-spotlight-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-stone-500">
              Grants, Bids &amp; Institutional Support
            </p>
            <h2
              id="funding-spotlight-heading"
              className="text-2xl font-serif font-medium text-stone-900"
            >
              Research Funding &amp; Open Calls ({FUNDING_CALLS.length} Verified Portals)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ecosystem', 'funding')}
            className="text-xs font-semibold text-[#14532D] hover:underline inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            Explore all {FUNDING_CALLS.length} funding calls
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FUNDING_CALLS.slice(0, 4).map((call) => (
            <article
              key={call.id}
              className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-mono text-stone-500">
                  {call.id} · {call.eligibility_region.split('(')[0].trim()}
                </p>
                <h3 className="text-base font-serif font-medium text-stone-900 leading-snug">
                  {call.name}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                  {call.funding_scope}
                </p>
              </div>
              <a
                href={call.portal_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
              >
                Open Portal <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Complete Repository Folders & Direct Hub Modules */}
      <section aria-labelledby="directory-heading" className="bg-[#F7F4EE] border border-stone-200 rounded-md p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-stone-500">
              GitHub Repository &amp; Hub Modules
            </p>
            <h2 id="directory-heading" className="text-xl font-serif font-medium text-stone-900">
              Explore All Repository Folders &amp; Collections
            </h2>
          </div>
          <a
            href={SURVEY_PROVENANCE.associated_repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#14532D] hover:underline inline-flex items-center gap-1"
          >
            Browse on GitHub ({SURVEY_PROVENANCE.associated_repository.slug})
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {REPO_FOLDERS.map((item) => {
            const folderPath = item.folder.startsWith('schemas/') ? 'schemas' : item.folder.replace(/\/$/, '');
            const githubFolderUrl = `${SURVEY_PROVENANCE.associated_repository.url}/tree/main/${folderPath}`;
            return (
              <div
                key={item.folder}
                className="bg-white border border-stone-200 rounded-md p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-stone-500">
                    <span>{item.folder}</span>
                    <span>{item.countLabel}</span>
                  </div>
                  <h3 className="text-sm font-serif font-medium text-stone-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.summary}</p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200/80">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route, item.subView)}
                    className="font-semibold text-[#14532D] hover:underline cursor-pointer"
                  >
                    Open in Hub
                  </button>
                  <a
                    href={githubFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-600 hover:text-stone-900 inline-flex items-center gap-0.5"
                  >
                    Folder <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-600">
          <span>
            Ready to add a missing Nigerian language resource, dataset, tool, or funding call?
          </span>
          <button
            type="button"
            onClick={onOpenContribute}
            className="font-semibold text-[#14532D] hover:underline cursor-pointer"
          >
            Open Contribution / PR Guide →
          </button>
        </div>
      </section>
    </div>
  );
}
