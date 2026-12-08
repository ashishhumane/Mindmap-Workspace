import { ArrowRight, Bookmark as BookmarkIcon, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { mindmapLink, type Bookmark } from "../data/studentApi";

export default function BookmarkedTopics({ topics }: { topics: Bookmark[] }) {
  return (
    <section className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Star size={26} className="text-amber-400" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Top 3 Bookmarked Topics
          </h2>
        </div>

        <Link to="/student/bookmarks" className="flex shrink-0 items-center gap-1 text-sm font-bold text-blue-700 hover:gap-2">
          View All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="space-y-2">
        {topics.length === 0 && <p className="text-slate-600">No bookmarked concepts yet.</p>}
        {topics.map((topic) => (
            <Link
              key={JSON.stringify([topic.mindmap_id, topic.node_id])}
              to={mindmapLink(topic.id, topic.node_id)}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3 transition hover:border-blue-200 hover:bg-blue-50/40"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  className="flex h-[60px] w-[65px] shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600"
                >
                  <BookmarkIcon size={28} aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-bold text-slate-900">
                    {topic.node_title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {topic.subject} · Class {topic.class_level}
                  </p>
                </div>
              </div>

              <BookmarkIcon
                size={23}
                className="shrink-0 fill-blue-600 text-blue-600"
              />
            </Link>
        ))}
      </div>
    </section>
  );
}
