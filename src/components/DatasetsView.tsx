import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { DATASETS, DatasetRecord, PAPER_BY_ID } from '../data/hubData';

interface DatasetsViewProps {
  initialQuery?: string;
}

export function DatasetsView({ initialQuery }: DatasetsViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery ?? '');
  const [selectedLang, setSelectedLang] = useState('All');
  const [selectedModality, setSelectedModality] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [activeDataset, setActiveDataset] = useState<DatasetRecord | null>(null);

  useEffect(() => {
    if (initialQuery !== undefined) setSearchQuery(initialQuery);
  }, [initialQuery]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DATASETS.filter((d) => {
      if (selectedLang !== 'All') {
        const prefix = selectedLang.toLowerCase().split(' ')[0];
        if (!d.languages.some((l) => l.toLowerCase().includes(prefix))) return false;
      }
      if (selectedModality !== 'All' && !d.modalities.includes(selectedModality)) {
        return false;
      }
      if (selectedAvailability !== 'All' && d.availability !== selectedAvailability) {
        return false;
      }
      if (q) {
        const hay = `${d.name} ${d.description} ${d.languages.join(' ')} ${d.nlp_tasks.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedLang, selectedModality, selectedAvailability]);

  const counts = useMemo(
    () => ({
      public: DATASETS.filter((d) => d.availability === 'publicly_downloadable').length,
      request: DATASETS.filter((d) => d.availability === 'upon_request_or_unknown').length,
      broken: DATASETS.filter((d) => d.availability === 'no_longer_accessible').length,
    }),
    []
  );

  const availLabel = (a: DatasetRecord['availability']) => {
    if (a === 'publicly_downloadable') return 'Publicly downloadable';
    if (a === 'no_longer_accessible') return 'Link reported broken in survey';
    return 'Upon request / Access unverified';
  };

  return (
    <section aria-labelledby="datasets-view-title" className="space-y-8">
      <div className="space-y-2 border-b border-stone-200 pb-6">
        <p className="text-xs uppercase tracking-widest text-stone-500">
          Survey Tables 1–6 &amp; Repo Registry · datasets/datasets.json
        </p>
        <h1
          id="datasets-view-title"
          className="text-3xl font-serif font-medium text-stone-900 tracking-tight"
        >
          Datasets &amp; Corpora ({DATASETS.length})
        </h1>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          Cataloged across text, audio, image, and multimodal modalities with Table 6 quality
          indicators (Annotation, Validation, Inter-Annotator Agreement, Accessibility).
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums text-stone-600">
          <span className="text-[#14532D] font-medium">
            {counts.public} publicly downloadable
          </span>
          <span aria-hidden="true">·</span>
          <span>{counts.request} upon request / unknown</span>
          <span aria-hidden="true">·</span>
          <span className="text-amber-800">{counts.broken} no longer accessible</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-stone-200 rounded-md p-5 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dataset, task, size..."
            aria-label="Search datasets"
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
          aria-label="Filter by language"
          value={selectedLang}
          onChange={(e) => setSelectedLang(e.target.value)}
          className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md"
        >
          {['All', 'Hausa', 'Yorùbá', 'Igbo', 'Nigerian Pidgin', 'Fulfulde', 'Tiv', 'Multilingual'].map(
            (l) => (
              <option key={l} value={l}>
                Language: {l}
              </option>
            )
          )}
        </select>

        <select
          aria-label="Filter by modality"
          value={selectedModality}
          onChange={(e) => setSelectedModality(e.target.value)}
          className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md"
        >
          {['All', 'text', 'audio', 'image', 'video', 'multimodal'].map((m) => (
            <option key={m} value={m}>
              Modality: {m}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by availability"
          value={selectedAvailability}
          onChange={(e) => setSelectedAvailability(e.target.value)}
          className="px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-md"
        >
          <option value="All">Availability: All</option>
          <option value="publicly_downloadable">Publicly downloadable</option>
          <option value="upon_request_or_unknown">Upon request / Unknown</option>
          <option value="no_longer_accessible">No longer accessible</option>
        </select>
      </div>

      {/* Dataset List */}
      <div className="bg-white border border-stone-200 rounded-md divide-y divide-stone-200/80">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-stone-500">
            No datasets match your filter criteria.
          </div>
        ) : (
          filtered.map((ds) => (
            <div
              key={ds.id}
              className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#FBF9F5] transition-colors"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500">
                  <span>{ds.id}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-stone-700">{ds.languages.join(', ')}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans">{ds.modalities.join(', ')}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-sans ${
                      ds.availability === 'publicly_downloadable'
                        ? 'text-[#14532D] font-medium'
                        : ds.availability === 'no_longer_accessible'
                        ? 'text-amber-800 font-medium'
                        : 'text-stone-500'
                    }`}
                  >
                    {availLabel(ds.availability)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveDataset(ds)}
                  className="text-left text-base font-serif font-medium text-stone-900 hover:text-[#14532D] cursor-pointer"
                >
                  {ds.name}
                </button>

                <p className="text-sm text-stone-600 leading-relaxed">{ds.description}</p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 pt-0.5">
                  <span>Size: {ds.size}</span>
                  <span aria-hidden="true">·</span>
                  <span>Annotation: {ds.quality_indicators.annotation_reported}</span>
                  <span aria-hidden="true">·</span>
                  <span>Validation: {ds.quality_indicators.validation_performed}</span>
                  <span aria-hidden="true">·</span>
                  <span>IAA: {ds.quality_indicators.inter_annotator_agreement}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveDataset(ds)}
                  className="px-3 py-1.5 text-xs font-medium text-stone-700 bg-[#F3EFE7] border border-stone-200 rounded hover:bg-stone-200/70 transition-colors cursor-pointer"
                >
                  Inspect
                </button>
                {ds.download_url && (
                  <a
                    href={ds.download_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] rounded hover:bg-[#166534] transition-colors whitespace-nowrap"
                  >
                    Download / Repo
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Dataset Detail Modal */}
      {activeDataset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/45"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ds-modal-title"
        >
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#FBF9F5] border border-stone-200 rounded-md p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-stone-500">
                  {activeDataset.id} · {activeDataset.source_and_collection}
                </p>
                <h2
                  id="ds-modal-title"
                  className="text-xl font-serif font-medium text-stone-900"
                >
                  {activeDataset.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveDataset(null)}
                aria-label="Close dataset details"
                className="p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed">{activeDataset.description}</p>

            <dl className="divide-y divide-stone-200 text-xs">
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Languages</dt>
                <dd className="col-span-2 text-stone-900">{activeDataset.languages.join(', ')}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Modalities &amp; Tasks</dt>
                <dd className="col-span-2 text-stone-900">
                  {activeDataset.modalities.join(', ')} · {activeDataset.nlp_tasks.join(', ')}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Size &amp; Format</dt>
                <dd className="col-span-2 text-stone-900">
                  {activeDataset.size} · {activeDataset.data_format}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Availability</dt>
                <dd className="col-span-2 text-stone-900">{availLabel(activeDataset.availability)}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Licence</dt>
                <dd className="col-span-2 text-stone-900">{activeDataset.license}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Quality Indicators</dt>
                <dd className="col-span-2 text-stone-700">{activeDataset.annotation_methodology}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">Known Limitations</dt>
                <dd className="col-span-2 text-stone-600">{activeDataset.known_limitations}</dd>
              </div>
              {activeDataset.introducing_publication_ids.length > 0 && (
                <div className="py-2.5 grid grid-cols-3 gap-4">
                  <dt className="text-stone-500">Linked Publication(s)</dt>
                  <dd className="col-span-2 space-y-1">
                    {activeDataset.introducing_publication_ids.map((pid) => {
                      const pub = PAPER_BY_ID.get(pid);
                      return (
                        <div key={pid} className="text-stone-900">
                          <span className="font-mono text-stone-500">{pid}:</span>{' '}
                          {pub ? `${pub.title} (${pub.year_label})` : pid}
                        </div>
                      );
                    })}
                  </dd>
                </div>
              )}
            </dl>

            {activeDataset.download_url && (
              <div className="pt-2">
                <a
                  href={activeDataset.download_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] rounded-md"
                >
                  Open Source Repository <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
