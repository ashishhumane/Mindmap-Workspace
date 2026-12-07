import {
  Upload,
  WandSparkles,
  CheckCircle2,
  BookOpen,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Material",
    description: "Teachers upload chapter materials and study resources.",
  },
  {
    number: "02",
    icon: WandSparkles,
    title: "Generate Mind Map",
    description: "AI transforms learning material into a visual mind map.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Review & Publish",
    description: "Teachers review and publish their learning resources.",
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Explore & Learn",
    description: "Students explore concepts and practise what they learn.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-blue-600">
            The learning journey
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            From chapters to clarity.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600">
            A simple process that connects teaching materials with visual
            learning.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative text-center">
                <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
                  <Icon size={34} strokeWidth={1.7} />

                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-xs font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 min-w-58.75 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    size={22}
                    className="absolute -right-5 top-8 hidden text-blue-200 lg:block"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
