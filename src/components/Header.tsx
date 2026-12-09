export type PrimaryRoute =
  | 'home'
  | 'papers'
  | 'datasets'
  | 'tools-resources'
  | 'ideas'
  | 'ecosystem';

export type SubView =
  | 'tools'
  | 'models'
  | 'linguistic'
  | 'benchmarks'
  | 'communities'
  | 'funding'
  | 'tutorials'
  | 'about'
  | 'qa';

interface HeaderProps {
  activeRoute: PrimaryRoute;
  onNavigate: (route: PrimaryRoute, subView?: SubView) => void;
  onOpenContribute: () => void;
}

const NAV_ITEMS: { id: PrimaryRoute; label: string; defaultSub?: SubView }[] = [
  { id: 'home', label: 'Home' },
  { id: 'papers', label: 'Papers' },
  { id: 'datasets', label: 'Datasets' },
  { id: 'tools-resources', label: 'Tools & Resources', defaultSub: 'tools' },
  { id: 'ideas', label: 'Research Ideas' },
  { id: 'ecosystem', label: 'Ecosystem', defaultSub: 'communities' },
];

export function Header({ activeRoute, onNavigate, onOpenContribute }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-serif text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          NaijaNLP
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id, item.defaultSub)}
                className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b ${
                  isActive
                    ? 'text-stone-900 border-[#14532D] font-semibold'
                    : 'text-stone-600 border-transparent hover:text-stone-900 hover:border-stone-300'
                } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenContribute}
            className="px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            Contribute
          </button>
        </div>
      </div>

      {/* Mobile / tablet navigation rail */}
      <div className="lg:hidden border-t border-stone-200/80 px-4 py-2 flex items-center gap-2 overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id, item.defaultSub)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isActive
                  ? 'bg-stone-900 text-[#FBF9F5]'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
