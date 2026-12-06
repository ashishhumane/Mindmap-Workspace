import { Link } from "react-router-dom";
import { Brain, ArrowLeft, BookOpen, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  mode: "login" | "register";
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  mode,
}: AuthLayoutProps) {
  return (
    <main className="min-h-screen bg-[#F8FAFF]">
      <div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-2">
        {/* Left: Branding panel */}
        <section className="relative hidden overflow-hidden bg-linear-to-b from-blue-50 via-white to-cyan-50 p-12 lg:flex lg:flex-col lg:justify-between xl:p-16">
          <div className="absolute -left-24 top-40 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />

          <Link
            to="/"
            className="relative z-10 text-3xl font-extrabold tracking-tight text-slate-900"
          >
            Mind<span className="text-blue-600">CBSE</span>
          </Link>

          <div className="relative z-10 mx-auto max-w-lg">
            <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100 text-blue-600">
              <Brain size={46} />
            </div>

            <h1 className="font-heading text-5xl font-extrabold leading-tight tracking-tight text-slate-900">
              Learn Smarter.
              <br />
              <span className="text-blue-600">Visualize Better.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Turn complex chapters into simple visual mind maps. Understand
              concepts, connect ideas and prepare with confidence.
            </p>

            <div className="mt-10 rounded-3xl border border-white bg-white/80 p-6 shadow-xl shadow-blue-900/5 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <BookOpen size={23} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">
                    Your learning journey starts here
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    CBSE Classes 9 & 10
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                  Mathematics
                </span>
                <span className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
                  Science
                </span>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-sm text-slate-500">
            © {new Date().getFullYear()} MindCBSE. All rights reserved.
          </p>
        </section>

        {/* Right: Authentication */}
        <section className="flex min-h-screen flex-col px-5 py-7 sm:px-10 lg:px-14 xl:px-20">
          <div className="flex items-center justify-between lg:justify-end">
            <Link
              to="/"
              className="text-2xl font-extrabold tracking-tight text-slate-900 lg:hidden"
            >
              Mind<span className="text-blue-600">CBSE</span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-center py-12">
            <div className="w-full max-w-md">
              <div className="mb-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  {mode === "login" ? (
                    <Sparkles size={25} />
                  ) : (
                    <BookOpen size={25} />
                  )}
                </div>

                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600">
                  Student Portal
                </p>

                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                  {subtitle}
                </p>
              </div>

              {children}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
