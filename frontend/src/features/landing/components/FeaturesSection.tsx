import { Brain, Network, Target, ArrowUpRight } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Mind Maps",
    description:
      "Transform complex chapters into clear and structured visual mind maps.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Network,
    title: "Interactive Learning",
    description:
      "Explore concepts, discover connections and understand topics visually.",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: Target,
    title: "Quick Practice",
    description:
      "Test your understanding with chapter-based practice questions.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-blue-600">
            Why MindCBSE
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Understand more.
            <br />
            Memorize less.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            A visual approach to make learning easier, clearer and more
            engaging.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-slate-100 bg-[#FBFCFF] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div
                  className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="font-heading text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>

                <div className="mt-7 flex items-center text-sm font-semibold text-blue-600">
                  Explore feature
                  <ArrowUpRight
                    size={18}
                    className="ml-2 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
