import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Header, PrimaryRoute, SubView } from './components/Header';
import { HomeView } from './components/HomeView';
import { PapersView } from './components/PapersView';
import { DatasetsView } from './components/DatasetsView';
import { ToolsAndResourcesView } from './components/ToolsAndResourcesView';
import { ResearchIdeasView } from './components/ResearchIdeasView';
import { EcosystemView } from './components/EcosystemView';
import { ContributeModal } from './components/ContributeModal';
import { SURVEY_PROVENANCE } from './data/hubData';

export function App() {
  const [route, setRoute] = useState<PrimaryRoute>('home');
  const [subView, setSubView] = useState<SubView>('tools');
  const [ecoView, setEcoView] = useState<'communities' | 'funding' | 'tutorials' | 'about' | 'qa'>('communities');
  const [paperFilters, setPaperFilters] = useState<{
    language?: string;
    theme?: string;
    query?: string;
  }>({});
  const [datasetQuery, setDatasetQuery] = useState<string | undefined>(undefined);
  const [ideaQuery, setIdeaQuery] = useState<string | undefined>(undefined);
  const [contributeOpen, setContributeOpen] = useState(false);

  const handleNavigate = (
    nextRoute: PrimaryRoute,
    nextSub?: SubView,
    filters?: { language?: string; theme?: string; query?: string }
  ) => {
    setRoute(nextRoute);
    if (nextRoute === 'tools-resources' && nextSub) {
      setSubView(nextSub);
    }
    if (
      nextRoute === 'ecosystem' &&
      (nextSub === 'communities' ||
        nextSub === 'funding' ||
        nextSub === 'tutorials' ||
        nextSub === 'about' ||
        nextSub === 'qa')
    ) {
      setEcoView(nextSub);
    }
    if (nextRoute === 'papers') {
      setPaperFilters(filters ?? {});
    }
    if (nextRoute === 'datasets') {
      setDatasetQuery(filters?.query);
    }
    if (nextRoute === 'ideas') {
      setIdeaQuery(filters?.query);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeToolsTab: 'tools' | 'models' | 'linguistic' | 'benchmarks' =
    subView === 'models' || subView === 'linguistic' || subView === 'benchmarks'
      ? subView
      : 'tools';

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header
        activeRoute={route}
        onNavigate={handleNavigate}
        onOpenContribute={() => setContributeOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 sm:py-14">
        {route === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenContribute={() => setContributeOpen(true)}
          />
        )}
        {route === 'papers' && <PapersView initialFilters={paperFilters} />}
        {route === 'datasets' && <DatasetsView initialQuery={datasetQuery} />}
        {route === 'tools-resources' && (
          <ToolsAndResourcesView
            activeTab={activeToolsTab}
            onChangeTab={(t) => setSubView(t)}
          />
        )}
        {route === 'ideas' && <ResearchIdeasView initialQuery={ideaQuery} />}
        {route === 'ecosystem' && (
          <EcosystemView
            activeTab={ecoView}
            onChangeTab={(t) => {
              if (
                t === 'communities' ||
                t === 'funding' ||
                t === 'tutorials' ||
                t === 'about' ||
                t === 'qa'
              ) {
                setEcoView(t);
              }
            }}
            onOpenContribute={() => setContributeOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-stone-200 bg-[#F7F4EE]/70">
        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-stone-600">
          <p>
            NaijaNLP Research &amp; Resources Hub · ACM Comput. Surv. DOI{' '}
            <span className="font-mono">10.1145/3872745</span> · MIT License ({SURVEY_PROVENANCE.author})
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('ecosystem', 'about')}
              className="hover:text-stone-900 cursor-pointer"
            >
              About &amp; Provenance
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('ecosystem', 'qa')}
              className="hover:text-stone-900 cursor-pointer"
            >
              QA &amp; Verification
            </button>
            <button
              type="button"
              onClick={() => setContributeOpen(true)}
              className="hover:text-stone-900 cursor-pointer"
            >
              Contribute
            </button>
            <a
              href={SURVEY_PROVENANCE.associated_repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-stone-800 hover:text-[#14532D]"
            >
              GitHub ({SURVEY_PROVENANCE.associated_repository.slug})
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <ContributeModal
        isOpen={contributeOpen}
        onClose={() => setContributeOpen(false)}
      />
    </div>
  );
}

export default App;
