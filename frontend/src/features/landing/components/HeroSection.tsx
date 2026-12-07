import {
  ArrowRight,
  Play,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate min-h-237.5 overflow-hidden bg-[#F8FAFF] px-5 pt-16 md:px-10 md:pt-20"
    >
      {/* Soft background decoration */}
      <div className="pointer-events-none absolute -left-32 top-64 -z-10 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-72 -z-10 h-80 w-80 rounded-full bg-cyan-100/40 blur-3xl" />

      {/* Background illustration */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-7.5 z-0 mx-auto flex h-[55%] items-end justify-center md:-bottom-12.5 md:h-[68%]">
        <img
          src="/images/mindcbse-hero.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-contain object-bottom"
        />
      </div>

      {/* Gradient overlay for text readability */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-1 h-[72%] bg-linear-to-b from-[#F8FAFF] via-[#F8FAFF]/95 via-55% to-transparent" />

      {/* Soft overlay to keep text readable */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-1 h-[65%] bg-linear-to-b from-[#F8FAFF] via-[#F8FAFF]/95 to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/90 px-5 py-2.5">
          <BookOpen size={18} className="text-blue-600" />
          <span className="text-sm font-semibold text-slate-800">
            CBSE Classes 9 & 10
          </span>
        </div> */}

        <h1 className="font-heading text-5xl font-extrabold leading-[1.08] tracking-[-0.065em] text-slate-900 sm:text-6xl md:text-7xl lg:text-[82px]">
          Learn Smarter.
          <br />
          <span className="text-blue-600">Visualize Better.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg md:text-xl">
          Turn complex chapters into interactive AI-powered mind maps,
          understand concepts, and revise with confidence.
        </p>

        {/* CTA buttons */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#how-it-works"
            className="inline-flex min-w-51.25 items-center justify-center gap-3 rounded-full border-2 border-blue-600 bg-white/90 px-7 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            <Play size={19} />
            Watch Demo
          </a>

          <a
            href="/portal-selection"
            className="inline-flex min-w-51.25 items-center justify-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-xl shadow-blue-600/25 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Explore MindCBSE
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
