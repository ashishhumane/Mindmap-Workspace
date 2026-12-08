import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  BookOpen,
  Brain,
  Sparkles,
  Layers3,
  FileUp,
  Network,
  CheckCircle2,
} from "lucide-react";

const studentFeatures = [
  { icon: Brain, text: "Explore interactive mind maps" },
  { icon: BookOpen, text: "Understand concepts easily" },
  { icon: CheckCircle2, text: "Practice chapter-wise MCQs" },
  { icon: Layers3, text: "Save and revisit your learning" },
];

const teacherFeatures = [
  { icon: FileUp, text: "Upload study materials" },
  { icon: Sparkles, text: "Generate AI-powered mind maps" },
  { icon: Network, text: "Edit and customise mind maps" },
  { icon: CheckCircle2, text: "Preview and publish content" },
];

export default function PortalSelection() {
  return (
    <main className="flex min-h-screen flex-col bg-[#F8FAFF] px-5 py-6 md:px-10">
      {/* Header */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tight text-slate-900"
        >
          Mind<span className="text-blue-600">CBSE</span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </header>

      {/* Main Content */}
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center py-8 md:py-10">
        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="mx-auto max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            Select how you want to use MindCBSE and get started.
          </p>
        </div>

        {/* Portal Cards */}
        <div className="mx-auto grid w-full max-w-5xl items-stretch gap-5 md:grid-cols-2 md:gap-6">
          {/* Student Portal */}
          <div className="group relative overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg p-20 md:p-15">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-50 transition duration-300 group-hover:scale-125" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <GraduationCap size={27} />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-blue-600">
                For Students
              </span>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                Learn Visually. Learn Better.
              </h2>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                Explore interactive mind maps, simplify difficult concepts and
                prepare for your CBSE exams with confidence.
              </p>

              {/* Features */}
              <div className="my-5 space-y-3">
                {studentFeatures.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Icon size={17} className="shrink-0 text-blue-600" />
                      <span className="text-sm font-medium text-slate-700">
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="mt-auto">
                <Link
                  to="/student/login"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Continue as Student
                  <ArrowRight size={17} />
                </Link>

                <p className="mt-3 text-center text-xs text-slate-500">
                  New to MindCBSE?{" "}
                  <Link
                    to="/student/register"
                    className="font-bold text-blue-600 hover:underline"
                  >
                    Create Student Account
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Teacher Portal */}
          <div className="group relative overflow-hidden rounded-2xl border border-cyan-100 bg-white p-20 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg md:p-15">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-50 transition duration-300 group-hover:scale-125" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                <BookOpen size={27} />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-700">
                For Teachers
              </span>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                Create. Simplify. Inspire.
              </h2>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                Transform your study materials into AI-generated mind maps and
                publish interactive resources for students.
              </p>

              {/* Features */}
              <div className="my-5 space-y-3">
                {teacherFeatures.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Icon size={17} className="shrink-0 text-cyan-600" />
                      <span className="text-sm font-medium text-slate-700">
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="mt-auto">
                <Link
                  to="/teacher/login"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-cyan-600/20 transition hover:bg-cyan-700"
                >
                  Continue as Teacher
                  <ArrowRight size={17} />
                </Link>

                <p className="mt-3 text-center text-xs text-slate-500">
                  New to MindCBSE?{" "}
                  <Link
                    to="/teacher/register"
                    className="font-bold text-cyan-700 hover:underline"
                  >
                    Create Teacher Account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

     
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} MindCBSE. All rights reserved.
      </footer>
    </main>
  );
}
