import {
  Star,
  Bookmark,
  FlaskConical,
  Dna,
  Pi,
  ArrowRight,
} from "lucide-react";
import { bookmarkedTopics } from "../data/dashboardData";

const topicIcons = {
  pi: Pi,
  flask: FlaskConical,
  dna: Dna,
};

const topicColors = {
  purple: "bg-purple-100 text-purple-600",
  cyan: "bg-cyan-100 text-cyan-600",
  teal: "bg-teal-100 text-teal-600",
};

export default function BookmarkedTopics() {
  return (
    <section className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Star size={26} className="text-amber-400" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Top 3 Bookmarked Topics
          </h2>
        </div>

        <button className="flex shrink-0 items-center gap-1 text-sm font-bold text-blue-700 hover:gap-2">
          View All <ArrowRight size={16} />
        </button>
      </div>

      <div className="space-y-2">
        {bookmarkedTopics.map((topic) => {
          const Icon = topicIcons[topic.icon as keyof typeof topicIcons];

          return (
            <div
              key={topic.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3 transition hover:border-blue-200 hover:bg-blue-50/40"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  className={`flex h-[60px] w-[65px] shrink-0 items-center justify-center rounded-xl ${
                    topicColors[topic.color as keyof typeof topicColors]
                  }`}
                >
                  <Icon size={32} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-bold text-slate-900">
                    {topic.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {topic.subject} · {topic.className}
                  </p>
                </div>
              </div>

              <Bookmark
                size={23}
                className="shrink-0 fill-blue-600 text-blue-600"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
