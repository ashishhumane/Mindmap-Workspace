import { Search, ChevronDown } from "lucide-react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import type { Account } from "../../../services/api";

export default function StudentNavbar() {
  const { account } = useOutletContext<{ account: Account }>();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-slate-100 bg-white/95 px-5 backdrop-blur md:px-8">
      {/* Search */}
      <form role="search" className="relative ml-12 w-full max-w-[590px] md:ml-0" onSubmit={(event) => {
        event.preventDefault();
        const term = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        if (term) navigate(`/student/search?q=${encodeURIComponent(term)}`);
      }}>
        <button type="submit" aria-label="Search" className="absolute left-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-600 hover:text-blue-700">
          <Search size={21} />
        </button>
        <input
          type="search" name="q" aria-label="Search chapters, mind maps or concepts" maxLength={100}
          placeholder="Search chapters, mind maps or concepts..."
          className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-sm outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </form>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-4 md:gap-6">
        <Link to="/student/profile" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
            {account.name.charAt(0).toUpperCase()}
          </div>

          <span className="hidden text-sm font-bold text-slate-900 lg:block">
            {account.name}
          </span>

          <ChevronDown size={17} className="hidden lg:block" />
        </Link>
      </div>
    </header>
  );
}
