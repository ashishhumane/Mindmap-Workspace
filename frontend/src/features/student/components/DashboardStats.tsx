import { BookOpen, Network, Bookmark } from "lucide-react";
import { dashboardStats } from "../data/dashboardData";

const icons = {
  book: BookOpen,
  mindmap: Network,
  bookmark: Bookmark,
};

export default function DashboardStats() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {dashboardStats.map((stat) => {
        const Icon = icons[stat.icon as keyof typeof icons];

        return (
          <div
            key={stat.title}
            className="flex min-h-[115px] items-center gap-5 rounded-[20px] border border-white bg-white p-5 shadow-[0_5px_20px_rgba(30,64,175,0.06)] transition hover:-translate-y-1 hover:shadow-md md:p-6"
          >
            <div
              className={`flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl ${stat.bg}`}
            >
              <Icon size={36} className={stat.text} strokeWidth={1.8} />
            </div>

            <div>
              <p className={`text-3xl font-extrabold ${stat.text}`}>
                {stat.value}
              </p>
              <h3 className="text-sm font-bold leading-5 text-slate-900 md:text-base">
                {stat.title}
              </h3>
            </div>
          </div>
        );
      })}
    </section>
  );
}
