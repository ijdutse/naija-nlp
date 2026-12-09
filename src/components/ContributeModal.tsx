import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { SURVEY_PROVENANCE } from '../data/hubData';

interface ContributeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SubmissionKind = 'paper' | 'dataset' | 'tool' | 'project';

export function ContributeModal({ isOpen, onClose }: ContributeModalProps) {
  const [kind, setKind] = useState<SubmissionKind>('paper');
  const [title, setTitle] = useState('');
  const [authorsOrMaintainer, setAuthorsOrMaintainer] = useState('');
  const [url, setUrl] = useState('');
  const [languages, setLanguages] = useState('Hausa, Yorùbá');
  const [licenseOrVenue, setLicenseOrVenue] = useState('');
  const [summary, setSummary] = useState('');
  const [copied, setCopied] = useState(false);

  const jsonPayload = useMemo(() => {
    const today = '2026-12-08';
    const langList = languages
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (kind === 'paper') {
      return JSON.stringify(
        {
          id: 'pub-XXX',
          title: title.trim() || 'Exact Original Publication Title',
          authors: authorsOrMaintainer.trim() || 'Author 1, Author 2',
          year: 2026,
          year_label: '2026',
          venue: licenseOrVenue.trim() || 'Conference or Journal Name',
          publication_type: 'conference_paper',
          doi: null,
          publisher_url: url.trim() || 'https://...',
          open_access_url: null,
          abstract: null,
          languages: langList.length ? langList : ['Hausa'],
          nlp_tasks: ['Requires classification'],
          research_themes: ['Requires classification'],
          introduces_new_resource: false,
          included_in_survey: false,
          source_origin: 'community_submission',
          verification_status: 'unverified',
          last_checked: today,
        },
        null,
        2
      );
    }

    if (kind === 'dataset') {
      return JSON.stringify(
        {
          id: 'ds-XXX',
          name: title.trim() || 'Dataset Name',
          description: summary.trim() || 'Concise description of dataset scope and collection.',
          languages: langList.length ? langList : ['Igbo'],
          nlp_tasks: ['Machine translation'],
          modalities: ['text'],
          size: 'Requires verification',
          availability: 'publicly_downloadable',
          download_url: url.trim() || 'https://github.com/...',
          license: licenseOrVenue.trim() || 'CC BY-SA 4.0',
          source_origin: 'community_submission',
          verification_status: 'unverified',
          last_checked: today,
        },
        null,
        2
      );
    }

    if (kind === 'tool') {
      return JSON.stringify(
        {
          id: 'tool-XXX',
          name: title.trim() || 'Tool or Model Name',
          resource_category: 'executable_software',
          description: summary.trim() || 'Tool description and supported workflow.',
          supported_languages: langList.length ? langList : ['Yorùbá'],
          supported_tasks: ['Diacritic restoration & orthography'],
          repository_url: url.trim() || 'https://github.com/...',
          license: licenseOrVenue.trim() || 'MIT',
          maintenance_status: 'Active',
          source_origin: 'community_submission',
          verification_status: 'unverified',
          last_checked: today,
        },
        null,
        2
      );
    }

    return JSON.stringify(
      {
        id: 'proj-XXX',
        title: title.trim() || 'Grounded Research Project Title',
        theme: licenseOrVenue.trim() || 'Foundational NLP',
        level: 'MSc',
        target_languages: langList.length ? langList : ['Kanuri'],
        research_problem: summary.trim() || 'Concrete gap grounded in NaijaNLP literature.',
        gap_certainty: 'hypothesis_requiring_investigation',
        execution_feasibility: ['existing_datasets', 'local_computing_resources'],
        linked_resources: {
          paper_ids: [],
          dataset_ids: [],
          tool_ids: [],
          linguistic_resource_ids: [],
          benchmark_ids: [],
          tutorial_ids: [],
        },
      },
      null,
      2
    );
  }, [kind, title, authorsOrMaintainer, url, languages, licenseOrVenue, summary]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-900/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contribute-modal-title"
    >
      <div className="w-full max-w-xl bg-[#FBF9F5] h-full overflow-y-auto border-l border-stone-200 p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-stone-500">
              GitHub Workflow · schemas/*.schema.json
            </p>
            <h2
              id="contribute-modal-title"
              className="text-2xl font-serif font-medium text-stone-900"
            >
              Contribute to NaijaNLP Hub
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contribute panel"
            className="p-2 text-stone-500 hover:text-stone-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-stone-600 leading-relaxed">
          Generate a schema-aligned JSON entry to submit via Pull Request or GitHub Issue
          templates in{' '}
          <span className="font-mono text-stone-800">{SURVEY_PROVENANCE.associated_repository.slug}</span>.
          Run <span className="font-mono text-stone-800">npm run validate</span> before submitting.
        </p>

        <div className="flex flex-wrap gap-1 p-1 bg-[#F3EFE7] border border-stone-200 rounded-md">
          {[
            { id: 'paper' as SubmissionKind, label: 'Publication' },
            { id: 'dataset' as SubmissionKind, label: 'Dataset' },
            { id: 'tool' as SubmissionKind, label: 'Tool / Model' },
            { id: 'project' as SubmissionKind, label: 'Project Idea' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setKind(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                kind === t.id ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label htmlFor="sub-title" className="block font-medium text-stone-700 mb-1">
              {kind === 'paper' ? 'Publication Title' : 'Name / Project Title'}
            </label>
            <input
              id="sub-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter exact title..."
              className="w-full px-3 py-2 bg-white border border-stone-200 rounded-md text-sm"
            />
          </div>

          {kind === 'paper' && (
            <div>
              <label htmlFor="sub-auth" className="block font-medium text-stone-700 mb-1">
                Authors
              </label>
              <input
                id="sub-auth"
                type="text"
                value={authorsOrMaintainer}
                onChange={(e) => setAuthorsOrMaintainer(e.target.value)}
                placeholder="Author 1, Author 2"
                className="w-full px-3 py-2 bg-white border border-stone-200 rounded-md text-sm"
              />
            </div>
          )}

          <div>
            <label htmlFor="sub-url" className="block font-medium text-stone-700 mb-1">
              DOI / Repository / Hosting URL
            </label>
            <input
              id="sub-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 bg-white border border-stone-200 rounded-md text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="sub-langs" className="block font-medium text-stone-700 mb-1">
                Target Languages (comma-separated)
              </label>
              <input
                id="sub-langs"
                type="text"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-stone-200 rounded-md text-sm"
              />
            </div>
            <div>
              <label htmlFor="sub-meta" className="block font-medium text-stone-700 mb-1">
                {kind === 'paper' ? 'Venue' : kind === 'project' ? 'Research Theme' : 'Licence'}
              </label>
              <input
                id="sub-meta"
                type="text"
                value={licenseOrVenue}
                onChange={(e) => setLicenseOrVenue(e.target.value)}
                placeholder={kind === 'paper' ? 'ACL / LREC / arXiv' : 'CC BY-SA 4.0'}
                className="w-full px-3 py-2 bg-white border border-stone-200 rounded-md text-sm"
              />
            </div>
          </div>

          {kind !== 'paper' && (
            <div>
              <label htmlFor="sub-desc" className="block font-medium text-stone-700 mb-1">
                Description / Problem Statement
              </label>
              <textarea
                id="sub-desc"
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-stone-200 rounded-md text-sm"
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-700">Schema-Compliant JSON Record</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] rounded cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied JSON' : 'Copy JSON'}
            </button>
          </div>
          <pre className="p-4 bg-[#1C1917] text-stone-100 rounded-md text-xs font-mono overflow-x-auto leading-relaxed">
            {jsonPayload}
          </pre>
        </div>

        <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <a
            href={`${SURVEY_PROVENANCE.associated_repository.url}/issues/new?title=${encodeURIComponent(
              `[${kind.toUpperCase()}] ${title.trim() || 'New Resource Submission'}`
            )}&body=${encodeURIComponent(
              `### Resource Submission (${kind})\n\nSubmitted via NaijaNLP Hub contributor form:\n\n\`\`\`json\n${jsonPayload}\n\`\`\`\n\n- [ ] URL / DOI verified directly\n- [ ] \`npm run validate\` checked`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
          >
            Submit via Pre-filled GitHub Issue <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={`${SURVEY_PROVENANCE.associated_repository.url}/issues/new/choose`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-600 hover:text-stone-900"
          >
            All Issue Templates
          </a>
        </div>
      </div>
    </div>
  );
}
