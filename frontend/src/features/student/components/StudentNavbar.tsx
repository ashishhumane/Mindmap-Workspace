import { Search, Bell, ChevronDown } from "lucide-react";

export default function StudentNavbar() {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-slate-100 bg-white/95 px-5 backdrop-blur md:px-8">
      {/* Search */}
      <div className="relative ml-12 w-full max-w-[590px] md:ml-0">
        <Search
          size={21}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />
        <input
          type="search"
          placeholder="Search chapters, mind maps or concepts..."
          className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-sm outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-4 md:gap-6">
        <button
          className="relative rounded-full bg-slate-50 p-3 text-slate-700 hover:bg-blue-50"
          aria-label="Notifications"
        >
          <Bell size={22} />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600" />
        </button>

        <button className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
            S
          </div>

          <span className="hidden text-sm font-bold text-slate-900 lg:block">
            Shrutika Tavale
          </span>

          <ChevronDown size={17} className="hidden lg:block" />
        </button>
      </div>
    </header>
  );
}
