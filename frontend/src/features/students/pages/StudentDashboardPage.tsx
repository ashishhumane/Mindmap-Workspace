import {
  LayoutDashboard,
  BookOpen,
  Brain,
  GraduationCap,
  Bookmark,
  UserRound,
  Search,
  Bell,
  ChevronRight,
  Atom,
  Calculator,
  Clock3,
  Target,
  TrendingUp,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import type { Account } from "../../../services/api";

const sidebarItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/student/dashboard" },
  { label: "Browse Subjects", icon: BookOpen, path: "/student/subjects" },
  { label: "My Mind Maps", icon: Brain, path: "/student/mind-maps" },
  { label: "My Learning", icon: GraduationCap, path: "/student/learning" },
  { label: "Bookmarks", icon: Bookmark, path: "/student/bookmarks" },
  { label: "Profile", icon: UserRound, path: "/student/profile" },
];

const subjects = [
  {
    name: "Mathematics",
    chapters: 15,
    icon: Calculator,
    color: "blue",
    description: "Explore formulas and solve problems.",
  },
  {
    name: "Science",
    chapters: 16,
    icon: Atom,
    color: "cyan",
    description: "Understand concepts visually.",
  },
];

const recentMaps = [
  {
    title: "Chemical Reactions and Equations",
    subject: "Science",
    class: "Class 10",
    time: "Recently added",
    color: "cyan",
  },
  {
    title: "Real Numbers",
    subject: "Mathematics",
    class: "Class 10",
    time: "Recently added",
    color: "blue",
  },
  {
    title: "Life Processes",
    subject: "Science",
    class: "Class 10",
    time: "Recently added",
    color: "green",
  },
];

export default function StudentDashboardPage() {
  const { account } = useOutletContext<{ account: Account }>();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFF] text-slate-900">
      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white px-5 py-7 transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-12 flex items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            Mind<span className="text-blue-600">CBSE</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Learning
        </p>

        <nav className="flex flex-col gap-2">
          {sidebarItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  index === 0
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl bg-blue-50 p-4">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
            <Brain size={21} />
          </div>
          <h3 className="font-semibold text-slate-900">Learn visually</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Explore concepts through interactive mind maps.
          </p>
          <Link
            to="/student/subjects"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600"
          >
            Explore now <ChevronRight size={16} />
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-[260px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="text-slate-600 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Student Portal
              </p>
              <p className="text-xs text-slate-400">Your learning space</p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
              <Search size={17} className="text-slate-400" />
              <input
                placeholder="Search chapters..."
                className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400 md:w-48"
              />
            </div>

            <button
              className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600" />
            </button>

            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                {account.name.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">{account.name}</p>
                <p className="text-xs text-slate-400">{account.grade ? `Class ${account.grade}` : "Grade pending"}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard body */}
        <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-8">
          {/* Welcome */}
          <section className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-blue-600">
                YOUR LEARNING SPACE
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Welcome back, {account.name}!
              </h1>
              <p className="mt-2 text-sm text-slate-500 md:text-base">
                Ready to explore something new today?
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-blue-100 bg-white px-4 py-3">
              <GraduationCap size={19} className="text-blue-600" />
              <span className="text-sm font-semibold text-slate-700">
                {account.grade ? `CBSE Class ${account.grade}` : "Grade pending"}
              </span>
            </div>
          </section>

          {/* Stats */}
          <section className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              {
                label: "Topics Explored",
                value: "12",
                icon: Brain,
                detail: "Across both subjects",
                color: "blue",
              },
              {
                label: "MCQs Attempted",
                value: "48",
                icon: Target,
                detail: "Keep practising",
                color: "cyan",
              },
              {
                label: "Practice Accuracy",
                value: "85%",
                icon: TrendingUp,
                detail: "Based on your attempts",
                color: "green",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{stat.label}</p>
                      <h2 className="mt-3 text-3xl font-bold text-slate-900">
                        {stat.value}
                      </h2>
                    </div>
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Icon size={21} />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-400">{stat.detail}</p>
                </div>
              );
            })}
          </section>

          {/* Subjects */}
          <section className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Explore Subjects
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose a subject to start learning.
                </p>
              </div>
              <Link
                to="/student/subjects"
                className="flex items-center gap-1 text-sm font-semibold text-blue-600"
              >
                View all <ChevronRight size={17} />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {subjects.map((subject) => {
                const Icon = subject.icon;
                const isMath = subject.name === "Mathematics";

                return (
                  <Link
                    to={`/student/subjects/${subject.name.toLowerCase()}`}
                    key={subject.name}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                          isMath
                            ? "bg-blue-50 text-blue-600"
                            : "bg-cyan-50 text-cyan-600"
                        }`}
                      >
                        <Icon size={27} />
                      </div>
                      <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500">
                        Class 10
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-slate-900">
                      {subject.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {subject.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm text-slate-400">
                        {subject.chapters} chapters
                      </span>
                      <span className="flex items-center gap-1 text-sm font-semibold text-blue-600">
                        Explore{" "}
                        <ChevronRight
                          size={17}
                          className="transition group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Recent mind maps */}
          <section className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Discover Mind Maps
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Explore published visual learning materials.
                </p>
              </div>
              <Link
                to="/student/mind-maps"
                className="flex items-center gap-1 text-sm font-semibold text-blue-600"
              >
                View all <ChevronRight size={17} />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {recentMaps.map((map) => (
                <Link
                  to="/student/mind-maps"
                  key={map.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Brain size={22} />
                    </div>
                    <Bookmark size={19} className="text-slate-400" />
                  </div>

                  <p className="mt-5 text-xs font-semibold text-blue-600">
                    {map.subject} · {map.class}
                  </p>
                  <h3 className="mt-2 min-h-12 font-semibold leading-6 text-slate-800">
                    {map.title}
                  </h3>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock3 size={14} /> {map.time}
                    </span>
                    <ChevronRight size={18} className="text-blue-600" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Continue learning */}
          <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 md:p-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  KEEP GOING
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Your next learning session awaits.
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Pick a chapter and continue exploring concepts.
                </p>
              </div>
              <Link
                to="/student/subjects"
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Browse Chapters <ChevronRight size={18} />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
