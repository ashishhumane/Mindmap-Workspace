import { Clock, Network, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { mindmapLink, type MindmapCard } from "../data/studentApi";

export default function RecentMindMaps({ maps }: { maps: MindmapCard[] }) {
  return (
    <section className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Clock size={27} className="text-blue-600" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Recent Mind Maps
          </h2>
        </div>

        <Link to="/student/mind-maps" className="flex shrink-0 items-center gap-1 text-sm font-bold text-blue-700 hover:gap-2">
          View All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="space-y-2">
        {maps.length === 0 && <p className="text-slate-600">No shared mind maps yet.</p>}
        {maps.map((map) => (
          <Link key={map.mindmap_id} to={mindmapLink(map.id)}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3 text-left transition hover:border-blue-200 hover:bg-blue-50/40"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-[60px] w-[105px] shrink-0 items-center justify-center rounded-xl bg-purple-50">
                <Network size={35} className="text-purple-500" />
              </div>

              <div className="min-w-0">
                <h3 className="truncate font-bold text-slate-900">
                  {map.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {map.subject} · Class {map.class_level}
                </p>
              </div>
            </div>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <ArrowRight size={20} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
