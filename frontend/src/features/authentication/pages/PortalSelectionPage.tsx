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

export default function PortalSelection() {
  return (
    <main className="min-h-screen bg-[#F8FAFF] px-5 py-8 md:px-10">
      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between">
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
      <section className="mx-auto max-w-6xl py-16 md:py-24">
        {/* Heading */}
        <div className="mb-14 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <Sparkles size={16} />
            Welcome to MindCBSE
          </div>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            Choose Your
            <span className="block text-blue-600">Learning Portal</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            Select how you want to use MindCBSE and get started.
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid gap-7 md:grid-cols-2 md:gap-8">
          {/* Student Portal */}
          <div className="group relative overflow-hidden rounded-[28px] border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10 md:p-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-50 transition group-hover:scale-125" />

            <div className="relative z-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                <GraduationCap size={34} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.15em] text-blue-600">
                For Students
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                Learn Visually.
                <br />
                Learn Better.
              </h2>

              <p className="mt-4 max-w-sm leading-7 text-slate-600">
                Explore interactive mind maps, simplify difficult concepts and
                prepare for your CBSE exams with confidence.
              </p>

              {/* Features */}
              <div className="my-8 space-y-4">
                {[
                  { icon: Brain, text: "Explore interactive mind maps" },
                  { icon: BookOpen, text: "Understand concepts easily" },
                  { icon: CheckCircle2, text: "Practice chapter-wise MCQs" },
                  { icon: Layers3, text: "Save and revisit your learning" },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Icon size={19} className="shrink-0 text-blue-600" />
                      <span className="text-sm font-medium text-slate-700">
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/student/login"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Continue as Student
                <ArrowRight size={19} />
              </Link>

              <p className="mt-5 text-center text-sm text-slate-500">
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

          {/* Teacher Portal */}
          <div className="group relative overflow-hidden rounded-[28px] border border-cyan-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-900/10 md:p-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-50 transition group-hover:scale-125" />

            <div className="relative z-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
                <BookOpen size={34} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.15em] text-cyan-700">
                For Teachers
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                Create.
                <br />
                Simplify. Inspire.
              </h2>

              <p className="mt-4 max-w-sm leading-7 text-slate-600">
                Transform your study materials into AI-generated mind maps and
                publish interactive resources for students.
              </p>

              {/* Features */}
              <div className="my-8 space-y-4">
                {[
                  { icon: FileUp, text: "Upload study materials" },
                  { icon: Sparkles, text: "Generate AI-powered mind maps" },
                  { icon: Network, text: "Edit and customise mind maps" },
                  { icon: CheckCircle2, text: "Preview and publish content" },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Icon size={19} className="shrink-0 text-cyan-600" />
                      <span className="text-sm font-medium text-slate-700">
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/teacher/login"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-600 px-6 py-4 font-semibold text-white shadow-lg shadow-cyan-600/20 transition hover:bg-cyan-700"
              >
                Continue as Teacher
                <ArrowRight size={19} />
              </Link>

              <p className="mt-5 text-center text-sm text-slate-500">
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

        {/* Bottom note */}
        <p className="mt-10 text-center text-sm text-slate-500">
          Designed for CBSE Classes 9 & 10 · Mathematics and Science
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} MindCBSE. All rights reserved.
      </footer>
    </main>
  );
}
