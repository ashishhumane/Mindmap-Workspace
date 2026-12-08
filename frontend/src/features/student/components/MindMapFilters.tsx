import { Network, Calculator, FlaskConical, Grid2X2, List } from "lucide-react";

export type SubjectFilter = "All" | "Mathematics" | "Science";
export type ViewMode = "grid" | "list";

interface MindMapFiltersProps {
  subject: SubjectFilter;
  setSubject: (value: SubjectFilter) => void;
  sort: string;
  setSort: (value: string) => void;
  view: ViewMode;
  setView: (value: ViewMode) => void;
  counts: {
    all: number;
    mathematics: number;
    science: number;
  };
}

export default function MindMapFilters({
  subject,
  setSubject,
  sort,
  setSort,
  view,
  setView,
  counts,
}: MindMapFiltersProps) {
  const tabs = [
    {
      label: "All" as SubjectFilter,
      count: counts.all,
      icon: Network,
    },
    {
      label: "Mathematics" as SubjectFilter,
      count: counts.mathematics,
      icon: Calculator,
    },
    {
      label: "Science" as SubjectFilter,
      count: counts.science,
      icon: FlaskConical,
    },
  ];

  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      {/* Subject tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-100 bg-white p-1 shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = subject === tab.label;

          return (
            <button
              key={tab.label}
              onClick={() => setSubject(tab.label)}
              className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              <Icon size={19} />
              {tab.label}
              <span className={active ? "text-blue-100" : "text-slate-500"}>
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Sort and view */}
      <div className="flex items-center gap-3">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 outline-none focus:border-blue-400"
          aria-label="Sort mind maps"
        >
          <option value="recent">Sort: Recent</option>
          <option value="oldest">Sort: Oldest</option>
          <option value="alphabetical">Sort: A to Z</option>
        </select>

        <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1">
          <button
            onClick={() => setView("grid")}
            aria-label="Grid view"
            className={`rounded-lg p-2.5 ${
              view === "grid"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Grid2X2 size={21} />
          </button>

          <button
            onClick={() => setView("list")}
            aria-label="List view"
            className={`rounded-lg p-2.5 ${
              view === "list"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <List size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
