import { useMemo, useState } from "react";

import StudentSidebar from "../components/StudentSidebar";
import StudentNavbar from "../components/StudentNavbar";
import MindMapsHeader from "../components/MindMapsHeader";
import MindMapFilters, {
  type SubjectFilter,
  type ViewMode,
} from "../components/MindMapFilters";
import MindMapCard from "../components/MindMapCard";

import { mindMapsData } from "../data/mindMapsData";
import type { MindMap } from "../data/mindMapsData";

export default function MindMapsPage() {
  const [subject, setSubject] = useState<SubjectFilter>("All");
  const [sort, setSort] = useState("recent");
  const [view, setView] = useState<ViewMode>("grid");

  const [mindMaps, setMindMaps] = useState<MindMap[]>(mindMapsData);

  // Filter and search mind maps
  const filteredMindMaps = useMemo(() => {
    let result = mindMaps.filter((item) => {
      const matchesSubject = subject === "All" || item.subject === subject;

      return matchesSubject;
    });

    // Sorting
    if (sort === "recent") {
      result.sort((a, b) => a.updatedOrder - b.updatedOrder);
    } else if (sort === "oldest") {
      result.sort((a, b) => b.updatedOrder - a.updatedOrder);
    } else if (sort === "alphabetical") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [mindMaps, subject, sort]);

  // Toggle bookmark
  const handleToggleBookmark = (id: number) => {
    setMindMaps((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, bookmarked: !item.bookmarked } : item,
      ),
    );
  };

  // Subject counts
  const counts = {
    all: mindMaps.length,
    mathematics: mindMaps.filter((item) => item.subject === "Mathematics")
      .length,
    science: mindMaps.filter((item) => item.subject === "Science").length,
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF]">
      {/* Sidebar */}
      <StudentSidebar />

      {/* Main area */}
      <div className="min-h-screen md:ml-[260px]">
        {/* Navbar */}
        <StudentNavbar />

        {/* Page content */}
        <main className="px-5 pb-10 pt-8 sm:px-7 lg:px-8">
          <div className="mx-auto max-w-[1600px]">
            {/* Heading */}
            <MindMapsHeader />

            {/* Filters */}
            <MindMapFilters
              subject={subject}
              setSubject={setSubject}
              sort={sort}
              setSort={setSort}
              view={view}
              setView={setView}
              counts={counts}
            />

            {/* Mind map cards */}
            {filteredMindMaps.length > 0 ? (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-4"
                }
              >
                {filteredMindMaps.map((mindMap) => (
                  <MindMapCard
                    key={mindMap.id}
                    mindMap={mindMap}
                    view={view}
                    onToggleBookmark={handleToggleBookmark}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <h3 className="text-lg font-bold text-slate-800">
                  No mind maps found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try another search or select a different subject.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
