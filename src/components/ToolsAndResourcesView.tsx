import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BENCHMARKS,
  LINGUISTIC_RESOURCES,
  MODELS,
  PAPER_BY_ID,
  TOOLS,
} from '../data/hubData';
import { SubView } from './Header';

interface ToolsAndResourcesViewProps {
  activeTab: 'tools' | 'models' | 'linguistic' | 'benchmarks';
  onChangeTab: (tab: SubView) => void;
}

export function ToolsAndResourcesView({
  activeTab,
  onChangeTab,
}: ToolsAndResourcesViewProps) {
  const [toolCatFilter, setToolCatFilter] = useState('All');
  const [lingTypeFilter, setLingTypeFilter] = useState('All');
  const [lingLangFilter, setLingLangFilter] = useState('All');

  const filteredTools = useMemo(() => {
    if (toolCatFilter === 'All') return TOOLS;
    return TOOLS.filter((t) => t.resource_category === toolCatFilter);
  }, [toolCatFilter]);

  const lingTypes = useMemo(
    () => ['All', ...Array.from(new Set(LINGUISTIC_RESOURCES.map((l) => l.resource_type)))],
    []
  );

  const filteredLing = useMemo(() => {
    return LINGUISTIC_RESOURCES.filter((l) => {
      if (lingTypeFilter !== 'All' && l.resource_type !== lingTypeFilter) return false;
      if (
        lingLangFilter !== 'All' &&
        !l.languages.some((lang) => lang.toLowerCase().includes(lingLangFilter.toLowerCase()))
      ) {
        return false;
      }
      return true;
    });
  }, [lingTypeFilter, lingLangFilter]);

  return (
    <section aria-labelledby="tools-resources-title" className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-stone-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-stone-500">
            Computational &amp; Linguistic Infrastructure
          </p>
          <h1
            id="tools-resources-title"
            className="text-3xl font-serif font-medium text-stone-900 tracking-tight"
          >
            NLP Tools, Models, Linguistic Resources &amp; Benchmarks
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            Separating executable software, pretrained models, frameworks, and conceptual
            methodologies alongside dictionaries, grammars, dialectal corpora, and benchmarks.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Resource categories"
          className="flex flex-wrap gap-1 p-1 bg-[#F3EFE7] border border-stone-200 rounded-md self-start lg:self-auto"
        >
          {[
            { id: 'tools' as SubView, label: `NLP Tools (${TOOLS.length})` },
            { id: 'models' as SubView, label: `Models (${MODELS.length})` },
            { id: 'linguistic' as SubView, label: `Linguistic (${LINGUISTIC_RESOURCES.length})` },
            { id: 'benchmarks' as SubView, label: `Benchmarks (${BENCHMARKS.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* NLP Tools Tab */}
      {activeTab === 'tools' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'All', label: 'All Categories' },
              { id: 'executable_software', label: 'Executable Software' },
              { id: 'pretrained_model', label: 'Pretrained Models' },
              { id: 'framework', label: 'Frameworks' },
              { id: 'conceptual_methodology', label: 'Conceptual Methodologies' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setToolCatFilter(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  toolCatFilter === cat.id
                    ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTools.map((tool) => (
              <article
                key={tool.id}
                className="bg-white border border-stone-200 rounded-md p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="font-mono">{tool.id}</span>
                    <span>{tool.resource_category.replace(/_/g, ' ')}</span>
                  </div>
                  <h2 className="text-lg font-serif font-medium text-stone-900">
                    {tool.name}
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {tool.description}
                  </p>

                  <dl className="pt-2 space-y-1 text-xs text-stone-600">
                    <div>
                      <span className="font-medium text-stone-800">Languages:</span>{' '}
                      {tool.supported_languages.join(', ')}
                    </div>
                    <div>
                      <span className="font-medium text-stone-800">Tasks:</span>{' '}
                      {tool.supported_tasks.join(', ')}
                    </div>
                    <div>
                      <span className="font-medium text-stone-800">Stack / Licence:</span>{' '}
                      {tool.implementation_language} · {tool.license}
                    </div>
                    <div>
                      <span className="font-medium text-stone-800">Setup:</span>{' '}
                      <span className="font-mono text-[11px]">{tool.installation_instructions}</span>
                    </div>
                  </dl>
                </div>

                <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-4 text-xs">
                  <span className="text-stone-500">{tool.maintenance_status}</span>
                  {(tool.repository_url || tool.documentation_url) && (
                    <a
                      href={tool.repository_url || tool.documentation_url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
                    >
                      Repository / Docs <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Pretrained Models Tab */}
      {activeTab === 'models' && (
        <div className="bg-white border border-stone-200 rounded-md divide-y divide-stone-200/80">
          {MODELS.map((m) => {
            const pub = m.associated_publication_id
              ? PAPER_BY_ID.get(m.associated_publication_id)
              : null;
            return (
              <div
                key={m.id}
                className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-stone-500">
                    {m.id} · {m.parameters_or_scale}
                  </div>
                  <h2 className="text-lg font-serif font-medium text-stone-900">{m.name}</h2>
                  <p className="text-sm text-stone-600">{m.architecture}</p>
                  <p className="text-xs text-stone-500">
                    Languages: {m.supported_languages.join(', ')} · Tasks: {m.tasks.join(', ')}
                  </p>
                  <p className="text-xs text-stone-600">{m.notes}</p>
                  {pub && (
                    <p className="text-xs text-stone-500">
                      Publication: {pub.title} ({pub.year_label})
                    </p>
                  )}
                </div>

                {m.model_url && (
                  <a
                    href={m.model_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] rounded-md whitespace-nowrap shrink-0 self-start md:self-auto"
                  >
                    Model Card / Weights <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Linguistic Resources Tab */}
      {activeTab === 'linguistic' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter linguistic resource type"
              value={lingTypeFilter}
              onChange={(e) => setLingTypeFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-white border border-stone-200 rounded-md"
            >
              {lingTypes.map((lt) => (
                <option key={lt} value={lt}>
                  Resource Type: {lt}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter linguistic resource language"
              value={lingLangFilter}
              onChange={(e) => setLingLangFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-white border border-stone-200 rounded-md"
            >
              {['All', 'Hausa', 'Yorùbá', 'Igbo', 'Nigerian Pidgin'].map((l) => (
                <option key={l} value={l}>
                  Language: {l}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-stone-200 rounded-md divide-y divide-stone-200/80">
            {filteredLing.map((lr) => (
              <div
                key={lr.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                    <span className="font-mono">{lr.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-stone-700">{lr.resource_type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lr.languages.join(', ')}</span>
                  </div>
                  <h2 className="text-base font-serif font-medium text-stone-900">{lr.name}</h2>
                  <p className="text-sm text-stone-600 leading-relaxed">{lr.description}</p>
                  <p className="text-xs text-stone-500">
                    Provenance: {lr.provenance} · Availability: {lr.availability} · Licence: {lr.license}
                  </p>
                </div>

                {lr.url && (
                  <a
                    href={lr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#14532D] bg-[#F3EFE7] border border-stone-200 rounded whitespace-nowrap shrink-0 self-start md:self-auto"
                  >
                    Access Resource <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Evaluation Benchmarks Tab */}
      {activeTab === 'benchmarks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENCHMARKS.map((b) => (
            <article
              key={b.id}
              className="bg-white border border-stone-200 rounded-md p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-mono text-stone-500">
                  {b.id} · {b.languages.join(', ')}
                </p>
                <h2 className="text-lg font-serif font-medium text-stone-900">{b.name}</h2>
                <p className="text-sm text-stone-600 leading-relaxed">{b.description}</p>
                <p className="text-xs text-stone-500">Tasks: {b.tasks.join(', ')}</p>
              </div>
              {b.url && (
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
                >
                  Open Benchmark <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
