import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  BENCH_BY_ID,
  DATASET_BY_ID,
  FUNDING_CALLS,
  LING_BY_ID,
  PAPER_BY_ID,
  PROJECTS,
  ProjectIdeaRecord,
  TOOL_BY_ID,
  TUT_BY_ID,
} from '../data/hubData';

interface ResearchIdeasViewProps {
  initialQuery?: string;
}

export function ResearchIdeasView({ initialQuery }: ResearchIdeasViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery ?? '');
  const [selectedTheme, setSelectedTheme] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedGapType, setSelectedGapType] = useState('All');
  const [onlyModestCompute, setOnlyModestCompute] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectIdeaRecord | null>(PROJECTS[0] ?? null);

  useEffect(() => {
    if (initialQuery !== undefined) {
      setSearchQuery(initialQuery);
      const match = PROJECTS.find((p) =>
        p.title.toLowerCase().includes(initialQuery.toLowerCase())
      );
      if (match) setActiveProject(match);
    }
  }, [initialQuery]);

  const themes = useMemo(
    () => ['All', ...Array.from(new Set(PROJECTS.map((p) => p.theme)))],
    []
  );

  const levels = [
    'All',
    'Undergraduate',
    'MSc',
    'PhD',
    'Academic research',
    'Industry & professional',
  ];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (selectedTheme !== 'All' && p.theme !== selectedTheme) return false;
      if (selectedLevel !== 'All' && p.level !== selectedLevel) return false;
      if (selectedGapType !== 'All' && p.gap_certainty !== selectedGapType) return false;
      if (onlyModestCompute && !p.execution_feasibility.includes('local_computing_resources')) {
        return false;
      }
      if (q) {
        const hay = `${p.title} ${p.theme} ${p.research_problem} ${p.target_languages.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedTheme, selectedLevel, selectedGapType, onlyModestCompute]);

  return (
    <section aria-labelledby="ideas-explorer-title" className="space-y-8">
      <div className="space-y-2 border-b border-stone-200 pb-6">
        <p className="text-xs uppercase tracking-widest text-stone-500">
          Stage 4 &amp; 5 · projects/projects.json
        </p>
        <h1
          id="ideas-explorer-title"
          className="text-3xl font-serif font-medium text-stone-900 tracking-tight"
        >
          Research Ideas &amp; Project Explorer ({PROJECTS.length})
        </h1>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          Literature-grounded research proposals across 11 themes and 5 academic/industry levels.
          Each proposal separates established survey gaps from hypotheses requiring investigation and
          links directly to usable datasets, tools, benchmarks, and tutorials.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search proposals or languages..."
              aria-label="Search research project ideas"
              className="w-full pl-9 pr-8 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by research theme"
            value={selectedTheme}
            onChange={(e) => setSelectedTheme(e.target.value)}
            className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md"
          >
            {themes.map((t) => (
              <option key={t} value={t}>
                Theme: {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by academic or career level"
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md"
          >
            {levels.map((lv) => (
              <option key={lv} value={lv}>
                Level: {lv}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by gap certainty"
            value={selectedGapType}
            onChange={(e) => setSelectedGapType(e.target.value)}
            className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md"
          >
            <option value="All">Evidence: All</option>
            <option value="established_survey_gap">Established survey gap</option>
            <option value="hypothesis_requiring_investigation">Hypothesis to investigate</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
          <label className="inline-flex items-center gap-2 text-stone-700 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyModestCompute}
              onChange={(e) => setOnlyModestCompute(e.target.checked)}
              className="accent-[#14532D]"
            />
            Feasible on local / modest computing resources
          </label>
          <span className="font-mono tabular-nums text-stone-500">
            Showing {filtered.length} of {PROJECTS.length} proposals
          </span>
        </div>
      </div>

      {/* Master-Detail Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Project Selector Column */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md divide-y divide-stone-200/80">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-stone-500">
              No project ideas matched your filters.
            </div>
          ) : (
            filtered.map((proj) => {
              const isSelected = activeProject?.id === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProject(proj)}
                  className={`w-full text-left p-4 transition-colors space-y-1.5 cursor-pointer ${
                    isSelected ? 'bg-[#F7F4EE]' : 'hover:bg-[#FBF9F5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="font-mono">{proj.id}</span>
                    <span>{proj.level} · {proj.indicative_duration}</span>
                  </div>
                  <h2 className="text-sm font-serif font-medium text-stone-900 leading-snug">
                    {proj.title}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {proj.theme} · {proj.target_languages.join(', ')}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Selected Proposal Specification & Linked Resources */}
        <div className="lg:col-span-7">
          {activeProject && (
            <article className="bg-white border border-stone-200 rounded-md p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b border-stone-200 pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="font-mono">{activeProject.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.theme}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      activeProject.gap_certainty === 'established_survey_gap'
                        ? 'text-[#14532D] font-semibold'
                        : 'text-amber-800 font-semibold'
                    }
                  >
                    {activeProject.gap_certainty === 'established_survey_gap'
                      ? 'Established survey gap'
                      : 'Hypothesis requiring investigation'}
                  </span>
                </div>
                <h2 className="text-2xl font-serif font-medium text-stone-900 leading-snug">
                  {activeProject.title}
                </h2>
                <p className="text-xs text-stone-500">
                  Target languages: {activeProject.target_languages.join(', ')} · Difficulty:{' '}
                  {activeProject.estimated_difficulty} · Duration: {activeProject.indicative_duration}
                </p>
              </div>

              <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-stone-500 mb-1">
                    Research Problem &amp; Significance
                  </h3>
                  <p>{activeProject.research_problem}</p>
                  <p className="mt-1.5 text-stone-600">{activeProject.motivation_and_significance}</p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-stone-500 mb-1">
                    Research Questions
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    {activeProject.research_questions.map((rq, idx) => (
                      <li key={idx}>{rq}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-stone-500 mb-1">
                    Identified Gap &amp; Literature Grounding
                  </h3>
                  <p>{activeProject.identified_research_gap}</p>
                  <p className="mt-1 text-xs text-stone-500">
                    Existing literature: {activeProject.existing_literature}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-stone-500 mb-1">
                    Methodology, Data &amp; Compute Feasibility
                  </h3>
                  <p>{activeProject.potential_methodology}</p>
                  <p className="mt-1.5 text-xs text-stone-600">
                    <span className="font-semibold text-stone-800">Suggested Datasets &amp; Tools:</span>{' '}
                    {activeProject.suggested_datasets_and_tools}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Execution requirements:{' '}
                    {activeProject.execution_feasibility
                      .map((f) => f.replace(/_/g, ' '))
                      .join(' · ')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-stone-200 text-xs">
                  <div>
                    <p className="font-semibold text-stone-800 mb-1">Evaluation Metrics</p>
                    <ul className="list-disc list-inside text-stone-600 space-y-0.5">
                      {activeProject.evaluation_metrics.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800 mb-1">Potential Venues &amp; Expertise</p>
                    <p className="text-stone-600">
                      Venues: {activeProject.potential_publication_venues.join(', ')}
                    </p>
                    <p className="text-stone-600 mt-1">
                      Expertise: {activeProject.required_expertise}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#F7F4EE] border border-stone-200 rounded text-xs space-y-1">
                  <p className="font-semibold text-stone-900">Ethical Considerations</p>
                  <p className="text-stone-600">{activeProject.ethical_considerations}</p>
                </div>
              </div>

              {/* Linked Resource Recommendations */}
              <div className="border-t border-stone-200 pt-5 space-y-3">
                <h3 className="text-xs uppercase tracking-widest text-stone-500">
                  Linked Resource Recommendations
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {activeProject.linked_resources.dataset_ids.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="font-semibold text-stone-800">Datasets</p>
                      {activeProject.linked_resources.dataset_ids.map((id) => {
                        const ds = DATASET_BY_ID.get(id);
                        if (!ds) return null;
                        return (
                          <div key={id} className="text-stone-600">
                            {ds.download_url ? (
                              <a
                                href={ds.download_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#14532D] hover:underline inline-flex items-center gap-1"
                              >
                                {ds.name} <ArrowUpRight className="w-3 h-3" />
                              </a>
                            ) : (
                              <span>{ds.name} (verify access)</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {activeProject.linked_resources.tool_ids.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="font-semibold text-stone-800">Tools &amp; Models</p>
                      {activeProject.linked_resources.tool_ids.map((id) => {
                        const tool = TOOL_BY_ID.get(id);
                        if (!tool) return null;
                        const link = tool.repository_url || tool.documentation_url;
                        return (
                          <div key={id} className="text-stone-600">
                            {link ? (
                              <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#14532D] hover:underline inline-flex items-center gap-1"
                              >
                                {tool.name} <ArrowUpRight className="w-3 h-3" />
                              </a>
                            ) : (
                              <span>{tool.name}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {activeProject.linked_resources.linguistic_resource_ids.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="font-semibold text-stone-800">Linguistic Resources</p>
                      {activeProject.linked_resources.linguistic_resource_ids.map((id) => {
                        const lr = LING_BY_ID.get(id);
                        if (!lr) return null;
                        return (
                          <div key={id} className="text-stone-600">
                            {lr.url ? (
                              <a
                                href={lr.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#14532D] hover:underline inline-flex items-center gap-1"
                              >
                                {lr.name} <ArrowUpRight className="w-3 h-3" />
                              </a>
                            ) : (
                              <span>{lr.name}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {(activeProject.linked_resources.benchmark_ids.length > 0 ||
                    activeProject.linked_resources.tutorial_ids.length > 0) && (
                    <div className="space-y-1.5">
                      <p className="font-semibold text-stone-800">Benchmarks &amp; Tutorials</p>
                      {activeProject.linked_resources.benchmark_ids.map((id) => {
                        const b = BENCH_BY_ID.get(id);
                        if (!b) return null;
                        return (
                          <div key={id} className="text-stone-600">
                            {b.url ? (
                              <a
                                href={b.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#14532D] hover:underline inline-flex items-center gap-1"
                              >
                                {b.name} <ArrowUpRight className="w-3 h-3" />
                              </a>
                            ) : (
                              <span>{b.name}</span>
                            )}
                          </div>
                        );
                      })}
                      {activeProject.linked_resources.tutorial_ids.map((id) => {
                        const t = TUT_BY_ID.get(id);
                        if (!t) return null;
                        return (
                          <div key={id} className="text-stone-600">
                            <a
                              href={t.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#14532D] hover:underline inline-flex items-center gap-1"
                            >
                              {t.title} <ArrowUpRight className="w-3 h-3" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {activeProject.linked_resources.paper_ids.length > 0 && (
                  <div className="pt-2 text-xs">
                    <p className="font-semibold text-stone-800 mb-1">Key Literature</p>
                    <div className="space-y-1 text-stone-600">
                      {activeProject.linked_resources.paper_ids.map((pid) => {
                        const p = PAPER_BY_ID.get(pid);
                        if (!p) return null;
                        return (
                          <div key={pid}>
                            <span className="font-mono text-stone-400">{pid}</span> · {p.title} ({p.year_label})
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {(() => {
                  const matchingGrants = FUNDING_CALLS.filter((g) =>
                    g.related_project_themes.includes(activeProject.theme)
                  );
                  if (matchingGrants.length === 0) return null;
                  return (
                    <div className="pt-3 border-t border-stone-200/80 text-xs space-y-1.5">
                      <p className="font-semibold text-stone-800">
                        Relevant Research Funding &amp; Grant Portals
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                        {matchingGrants.map((grant) => (
                          <a
                            key={grant.id}
                            href={grant.portal_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#14532D] hover:underline inline-flex items-center gap-1"
                          >
                            {grant.name} <ArrowUpRight className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
