import { Link } from "react-router-dom";
import {
  Bookmark,
  Clock3,
  Calculator,
  FlaskConical,
  ArrowRight,
} from "lucide-react";
import type { MindMap } from "../data/mindMapsData";
import MindMapPreview from "./MindMapPreview";

interface MindMapCardProps {
  mindMap: MindMap;
  view: "grid" | "list";
  onToggleBookmark: (id: number) => void;
}

export default function MindMapCard({
  mindMap,
  view,
  onToggleBookmark,
}: MindMapCardProps) {
  const isMath = mindMap.subject === "Mathematics";
  const SubjectIcon = isMath ? Calculator : FlaskConical;

  return (
    <article
      className={`group relative rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg ${
        view === "list" ? "flex flex-col gap-4 sm:flex-row" : ""
      }`}
    >
      {/* Preview */}
      <div className={view === "list" ? "w-full sm:w-64 sm:shrink-0" : ""}>
        <MindMapPreview
          title={mindMap.title}
          color={mindMap.color}
          lightColor={mindMap.lightColor}
        />
      </div>

      {/* Bookmark */}
      <button
        onClick={() => onToggleBookmark(mindMap.id)}
        aria-label={mindMap.bookmarked ? "Remove bookmark" : "Add bookmark"}
        className={`absolute right-5 top-5 z-10 rounded-md p-1 transition ${
          mindMap.bookmarked
            ? "text-blue-600"
            : "text-blue-600 hover:bg-blue-50"
        }`}
      >
        <Bookmark
          size={23}
          fill={mindMap.bookmarked ? "currentColor" : "none"}
          strokeWidth={2}
        />
      </button>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col px-2 pb-1 pt-2">
        <h3 className="truncate text-lg font-bold text-slate-900">
          {mindMap.title}
        </h3>

        {/* Subject and class */}
        <div className="mt-2 flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{
              color: mindMap.color,
              backgroundColor: mindMap.lightColor,
            }}
          >
            <SubjectIcon size={23} />
          </span>

          <span className="text-sm font-semibold text-slate-800">
            {mindMap.subject}
            <span className="mx-1 text-slate-400">·</span>
            <span className="font-normal text-slate-600">
              {mindMap.className}
            </span>
          </span>
        </div>

        {/* Updated and action */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Clock3 size={18} />
            <span>{mindMap.updated}</span>
          </div>

          <Link
            to={`/student/mind-maps/${mindMap.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500 px-3.5 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            View Mind Map
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
