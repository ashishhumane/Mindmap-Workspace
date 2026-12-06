import { Brain, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white px-5 py-12 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="inline-flex items-center gap-2">
              <Brain size={32} className="text-blue-600" />

              <span className="font-heading text-2xl font-extrabold tracking-tight text-slate-900">
                Mind<span className="text-blue-600">CBSE</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Making learning visual, simple and meaningful. Discover a smarter
              way to understand and revise your CBSE chapters.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-bold text-slate-900">
              Quick Links
            </h4>

            <div className="mt-5 flex flex-col gap-4 text-sm text-slate-600">
              <a href="#home" className="hover:text-blue-600">
                Home
              </a>
              <a href="#features" className="hover:text-blue-600">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-blue-600">
                How It Works
              </a>
              <a href="#portals" className="hover:text-blue-600">
                Portals
              </a>
            </div>
          </div>

          {/* Portals */}
          <div>
            <h4 className="font-heading text-sm font-bold text-slate-900">
              Portals
            </h4>

            <div className="mt-5 flex flex-col gap-4 text-sm text-slate-600">
              <a href="/student/login" className="hover:text-blue-600">
                Student Login
              </a>
              <a href="/teacher/login" className="hover:text-blue-600">
                Teacher Login
              </a>
              <a href="/portal-selection" className="hover:text-blue-600">
                Get Started
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-slate-100 pt-7 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} MindCBSE. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
          >
            Back to top
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
