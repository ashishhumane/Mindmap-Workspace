import { ArrowLeft, Bookmark, Download, Maximize2, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface MindMapHeaderProps {
  title: string;
  subject: string;
  className: string;
  bookmarked: boolean;
  onBookmark: () => void;
}

export default function MindMapHeader({
  title,
  subject,
  className,
  bookmarked,
  onBookmark,
}: MindMapHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div>
        <button
          onClick={() => navigate("/student/mind-maps")}
          className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Mind Maps
        </button>

        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>

        <p className="mt-1 text-sm text-slate-500">
          {subject} <span className="mx-2">•</span> {className}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={onBookmark}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600"
        >
          <Bookmark size={17} fill={bookmarked ? "currentColor" : "none"} />
          {bookmarked ? "Bookmarked" : "Bookmark"}
        </button>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600"
        >
          <Download size={17} />
          Download
        </button>

        <button
          onClick={() => {
            if (navigator.share) {
              navigator
                .share({
                  title,
                  url: window.location.href,
                })
                .catch(() => {});
            } else {
              navigator.clipboard.writeText(window.location.href);
            }
          }}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600"
        >
          <Share2 size={17} />
          Share
        </button>
      </div>
    </div>
  );
}
