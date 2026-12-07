import {
  GraduationCap,
  Users,
  BookOpen,
  FileText,
  ArrowRight,
} from "lucide-react";

export default function PortalSection() {
  return (
    <section id="portals" className="bg-[#F8FAFF] px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-blue-600">
            Choose your experience
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            One platform. Two experiences.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600">
            Whether you teach or learn, MindCBSE gives you the tools to make
            education more visual.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {/* Student Portal */}
          <div className="group overflow-hidden rounded-[28px] border border-blue-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:p-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <GraduationCap size={35} />
            </div>

            <h3 className="font-heading text-2xl font-bold text-slate-900">
              For Students
            </h3>

            <p className="mt-3 max-w-md leading-7 text-slate-600">
              Explore visual mind maps, understand difficult concepts and
              practise with confidence.
            </p>

            <a
              href="/student/login"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore as Student
              <ArrowRight size={18} />
            </a>

            <div className="mt-10 flex items-end justify-between">
              <div className="space-y-3">
                <div className="h-3 w-36 rounded-full bg-blue-100" />
                <div className="h-3 w-28 rounded-full bg-slate-100" />
                <div className="h-3 w-32 rounded-full bg-slate-100" />
              </div>

              <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-blue-50 text-blue-500 transition group-hover:scale-105">
                <BookOpen size={54} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Teacher Portal */}
          <div className="group overflow-hidden rounded-[28px] border border-cyan-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:p-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
              <Users size={34} />
            </div>

            <h3 className="font-heading text-2xl font-bold text-slate-900">
              For Teachers
            </h3>

            <p className="mt-3 max-w-md leading-7 text-slate-600">
              Transform your teaching materials into structured visual learning
              resources.
            </p>

            <a
              href="/teacher/login"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700"
            >
              Explore as Teacher
              <ArrowRight size={18} />
            </a>

            <div className="mt-10 flex items-end justify-between">
              <div className="space-y-3">
                <div className="h-3 w-36 rounded-full bg-cyan-100" />
                <div className="h-3 w-28 rounded-full bg-slate-100" />
                <div className="h-3 w-32 rounded-full bg-slate-100" />
              </div>

              <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-cyan-50 text-cyan-600 transition group-hover:scale-105">
                <FileText size={54} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
