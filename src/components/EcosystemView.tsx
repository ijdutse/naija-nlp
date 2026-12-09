import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COMMUNITIES,
  DOCUMENTATION_FILES,
  FUNDING_CALLS,
  INITIATIVES,
  QA_REPORT,
  SUBMISSION_QUEUE,
  SURVEY_PROVENANCE,
  TUTORIALS,
} from '../data/hubData';
import { SubView } from './Header';

interface EcosystemViewProps {
  activeTab: 'communities' | 'funding' | 'tutorials' | 'about' | 'qa';
  onChangeTab: (tab: SubView) => void;
  onOpenContribute: () => void;
}

export function EcosystemView({
  activeTab,
  onChangeTab,
  onOpenContribute,
}: EcosystemViewProps) {
  const [selectedDocPath, setSelectedDocPath] = useState(DOCUMENTATION_FILES[0].path);
  const [fundingRegionFilter, setFundingRegionFilter] = useState<'all' | 'nigeria' | 'africa' | 'global'>('all');
  const currentDoc =
    DOCUMENTATION_FILES.find((d) => d.path === selectedDocPath) ?? DOCUMENTATION_FILES[0];

  const filteredFundingCalls = FUNDING_CALLS.filter((call) => {
    const reg = call.eligibility_region.toLowerCase();
    if (fundingRegionFilter === 'nigeria') return reg.includes('nigeria') || reg.includes('pan-african') || reg.includes('africa');
    if (fundingRegionFilter === 'africa') return reg.includes('africa') || reg.includes('lmic');
    if (fundingRegionFilter === 'global') return reg.includes('global');
    return true;
  });

  return (
    <section aria-labelledby="ecosystem-title" className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-stone-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-stone-500">
            Community, Learning &amp; Governance
          </p>
          <h1
            id="ecosystem-title"
            className="text-3xl font-serif font-medium text-stone-900 tracking-tight"
          >
            Communities, Tutorials, About &amp; Quality Assurance
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            Research groups, funding collaboratives, tutorials, bibliographic provenance, and
            automated metadata QA reports.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Ecosystem views"
          className="flex flex-wrap gap-1 p-1 bg-[#F3EFE7] border border-stone-200 rounded-md self-start lg:self-auto"
        >
          {[
            { id: 'communities' as SubView, label: 'Communities & Labs' },
            { id: 'funding' as SubView, label: 'Funding & Bids' },
            { id: 'tutorials' as SubView, label: 'Tutorials' },
            { id: 'about' as SubView, label: 'About & Docs' },
            { id: 'qa' as SubView, label: 'QA & Verification' },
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

      {/* Communities & Initiatives */}
      {activeTab === 'communities' && (
        <div className="space-y-10">
          <div className="space-y-4">
            <h2 className="text-xl font-serif font-medium text-stone-900">
              Research Groups, Communities &amp; Open-Source Projects ({COMMUNITIES.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COMMUNITIES.map((c) => (
                <article
                  key={c.id}
                  className="bg-white border border-stone-200 rounded-md p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-stone-500">
                      {c.id} · {c.entity_type.replace(/_/g, ' ')}
                    </div>
                    <h3 className="text-lg font-serif font-medium text-stone-900">{c.name}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{c.description}</p>
                    <p className="text-xs text-stone-500">
                      Participation: {c.participation_info}
                    </p>
                  </div>
                  {c.website && (
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
                    >
                      Official Website <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-medium text-stone-900">
              Workshops, Initiatives &amp; Funding Programs ({INITIATIVES.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INITIATIVES.map((init) => (
                <article
                  key={init.id}
                  className="bg-white border border-stone-200 rounded-md p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-stone-500">
                      {init.id} · {init.entity_type.replace(/_/g, ' ')}
                    </div>
                    <h3 className="text-lg font-serif font-medium text-stone-900">{init.name}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{init.description}</p>
                    <p className="text-xs text-stone-500">{init.participation_info}</p>
                  </div>
                  {init.website && (
                    <a
                      href={init.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
                    >
                      Initiative Portal <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Research Funding, Grants & Bids Calls */}
      {activeTab === 'funding' && (
        <div className="space-y-6">
          <div className="bg-[#F7F4EE] border border-stone-200 rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-mono text-stone-500">
                initiatives/funding-calls.json · Verified {FUNDING_CALLS.length} portals
              </p>
              <h2 className="text-xl font-serif font-medium text-stone-900">
                Research Funding, Grants &amp; Open Calls
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                Real Nigerian, pan-African, and open-source grant portals supporting low-resource
                dataset creation, NLP tooling, and applied AI. Always verify active submission dates
                directly on the official funder portal.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                { id: 'all' as const, label: 'All Portals' },
                { id: 'nigeria' as const, label: 'Nigeria Eligible' },
                { id: 'africa' as const, label: 'Africa / LMIC' },
                { id: 'global' as const, label: 'Global Open-Source' },
              ].map((flt) => (
                <button
                  key={flt.id}
                  type="button"
                  onClick={() => setFundingRegionFilter(flt.id)}
                  className={`px-3 py-1.5 rounded border text-xs font-medium cursor-pointer transition-colors ${
                    fundingRegionFilter === flt.id
                      ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {flt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFundingCalls.map((call) => (
              <article
                key={call.id}
                className="bg-white border border-stone-200 rounded-md p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-stone-500">
                    <span>
                      {call.id} · {call.call_type.replace(/_/g, ' ')}
                    </span>
                    <span className="text-[#14532D] font-semibold">
                      {call.call_cadence_and_status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-serif font-medium text-stone-900 leading-snug">
                      {call.name}
                    </h3>
                    <p className="text-xs font-medium text-stone-600">
                      {call.funder_or_consortium} · {call.eligibility_region}
                    </p>
                  </div>

                  <dl className="space-y-2 text-xs text-stone-600 pt-1">
                    <div>
                      <dt className="font-semibold text-stone-800 inline">Eligible Applicants: </dt>
                      <dd className="inline">{call.eligible_applicants}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-stone-800 inline">Funding Scope: </dt>
                      <dd className="inline">{call.funding_scope}</dd>
                    </div>
                  </dl>

                  <div className="space-y-1 pt-1">
                    <p className="text-xs font-semibold text-stone-800">Thematic Focus</p>
                    <ul className="list-disc list-inside text-xs text-stone-600 space-y-0.5">
                      {call.thematic_focus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="p-3 bg-[#F7F4EE] border border-stone-200 rounded text-xs text-stone-600">
                    <span className="font-semibold text-stone-800">Call Status Note: </span>
                    {call.deadline_note}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-stone-200 text-xs">
                  <a
                    href={call.portal_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
                  >
                    Official Application Portal <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  {call.secondary_url && (
                    <a
                      href={call.secondary_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-stone-900 hover:underline"
                    >
                      Program Overview <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tutorials */}
      {activeTab === 'tutorials' && (
        <div className="bg-white border border-stone-200 rounded-md divide-y divide-stone-200/80">
          {TUTORIALS.map((tut) => (
            <div
              key={tut.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="text-xs font-mono text-stone-500">
                  {tut.id} · {tut.category} · {tut.target_audience}
                </div>
                <h2 className="text-base font-serif font-medium text-stone-900">{tut.title}</h2>
                <p className="text-sm text-stone-600">{tut.description}</p>
              </div>
              <a
                href={tut.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#14532D] bg-[#F3EFE7] border border-stone-200 rounded whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                Open Guide <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}

      {/* About, Survey Provenance & Repo Docs */}
      {activeTab === 'about' && (
        <div className="space-y-8">
          <div className="bg-white border border-stone-200 rounded-md p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl font-serif font-medium text-stone-900">
                Primary Survey Versions &amp; Provenance
              </h2>
              <p className="text-xs text-stone-500">
                Recorded in metadata/survey-provenance.json
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SURVEY_PROVENANCE.versions_examined.map((v) => (
                <div key={v.version_label} className="p-4 bg-[#F7F4EE] border border-stone-200 rounded space-y-2 text-xs">
                  <h3 className="text-sm font-serif font-medium text-stone-900">
                    {v.version_label}
                  </h3>
                  <p className="text-stone-600 leading-relaxed">{v.notes}</p>
                  <div className="pt-1 flex flex-wrap gap-3">
                    {v.publisher_url && (
                      <a
                        href={v.publisher_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#14532D] hover:underline inline-flex items-center gap-1"
                      >
                        ACM DOI ({v.doi}) <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    {v.open_access_pdf && (
                      <a
                        href={v.open_access_pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#14532D] hover:underline inline-flex items-center gap-1"
                      >
                        arXiv PDF ({v.arxiv_id}) <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Repository Documentation Reader */}
          <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F7F4EE] border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-serif font-medium text-stone-900">
                Repository Documentation &amp; Roadmap
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {DOCUMENTATION_FILES.map((doc) => (
                  <button
                    key={doc.path}
                    type="button"
                    onClick={() => setSelectedDocPath(doc.path)}
                    className={`px-2.5 py-1 text-xs font-mono rounded cursor-pointer ${
                      selectedDocPath === doc.path
                        ? 'bg-[#14532D] text-[#FBF9F5]'
                        : 'bg-white border border-stone-200 text-stone-700'
                    }`}
                  >
                    {doc.path}
                  </button>
                ))}
              </div>
            </div>
            <pre className="p-6 text-xs font-mono text-stone-800 whitespace-pre-wrap leading-relaxed overflow-x-auto">
              {currentDoc.content}
            </pre>
          </div>
        </div>
      )}

      {/* QA & Verification Dashboard */}
      {activeTab === 'qa' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 border border-stone-200 rounded-md bg-white divide-y md:divide-y-0 md:divide-x divide-stone-200">
            <div className="p-5 space-y-1">
              <p className="text-2xl font-serif font-medium text-[#14532D] uppercase">
                {QA_REPORT.status}
              </p>
              <p className="text-xs text-stone-500">Schema &amp; Referential Check</p>
            </div>
            <div className="p-5 space-y-1">
              <p className="text-2xl font-serif font-medium text-stone-900 tabular-nums">
                {QA_REPORT.duplicates_detected.length}
              </p>
              <p className="text-xs text-stone-500">Duplicate Records Detected</p>
            </div>
            <div className="p-5 space-y-1">
              <p className="text-2xl font-serif font-medium text-stone-900 tabular-nums">
                {QA_REPORT.verification_breakdown.papers.verified} /{' '}
                {QA_REPORT.verification_breakdown.papers.verified +
                  QA_REPORT.verification_breakdown.papers.partially_verified}
              </p>
              <p className="text-xs text-stone-500">Papers with Verified DOI/URL</p>
            </div>
            <div className="p-5 space-y-1">
              <p className="text-2xl font-serif font-medium text-stone-900 tabular-nums">
                {QA_REPORT.verification_breakdown.datasets.verified} /{' '}
                {QA_REPORT.verification_breakdown.datasets.verified +
                  QA_REPORT.verification_breakdown.datasets.partially_verified}
              </p>
              <p className="text-xs text-stone-500">Datasets with Public URLs</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Flagged Links / Quality Notices */}
            <div className="bg-white border border-stone-200 rounded-md p-6 space-y-4">
              <h2 className="text-lg font-serif font-medium text-stone-900">
                Link &amp; Metadata Audit Findings
              </h2>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 bg-[#F7F4EE] border border-stone-200 rounded space-y-1">
                  <p className="font-semibold text-stone-900">
                    Broken Dataset Links Documented in Survey
                  </p>
                  {QA_REPORT.broken_dataset_links_documented.map((b) => (
                    <p key={b.id} className="text-stone-600 font-mono">
                      {b.id}: {b.name} — flagged as no_longer_accessible
                    </p>
                  ))}
                </div>

                <div className="p-3.5 bg-[#F7F4EE] border border-stone-200 rounded space-y-1">
                  <p className="font-semibold text-stone-900">
                    Truncated / Placeholder URLs Flagged by Validator
                  </p>
                  {QA_REPORT.malformed_or_placeholder_urls.length === 0 ? (
                    <p className="text-[#14532D] font-mono">
                      None detected (0 truncated or placeholder URLs across all catalogs).
                    </p>
                  ) : (
                    QA_REPORT.malformed_or_placeholder_urls.map((u) => (
                      <p key={u.id} className="text-stone-600 font-mono break-all">
                        {u.collection}:{u.id} ({u.field}) → {u.url}
                      </p>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Controlled Submission Review Queue */}
            <div className="bg-white border border-stone-200 rounded-md p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-serif font-medium text-stone-900">
                  Controlled Discovery &amp; Review Queue
                </h2>
                <button
                  type="button"
                  onClick={onOpenContribute}
                  className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
                >
                  Submit Entry
                </button>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Per repository governance, community proposals and automated discovery leads remain in{' '}
                <span className="font-mono">metadata/submission-queue.json</span> until maintainer
                verification of DOI, URL, and licence.
              </p>

              <div className="divide-y divide-stone-200">
                {SUBMISSION_QUEUE.map((sub) => (
                  <div key={sub.id} className="py-3 space-y-1 text-xs">
                    <div className="flex items-center justify-between text-stone-500 font-mono">
                      <span>
                        {sub.id} · {sub.submission_type}
                      </span>
                      <span className="text-amber-800">{sub.review_status}</span>
                    </div>
                    <p className="font-medium text-stone-900">{sub.proposed_title}</p>
                    <p className="text-stone-600">{sub.verification_notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
