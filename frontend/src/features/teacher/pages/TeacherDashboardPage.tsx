import SignOutButton from "../../authentication/components/SignOutButton";
import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import type { Account } from "../../../services/api";
import {
  LayoutDashboard,
  Brain,
  FileText,
  UserRound,
  Search,
  Bell,
  Plus,
  Upload,
  MoreHorizontal,
  Clock3,
  CheckCircle2,
  FileEdit,
  BookOpen,
  ChevronRight,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const sidebarItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/teacher/dashboard",
  },
  {
    label: "Create Mind Map",
    icon: Plus,
    path: "/teacher/create-mind-map",
  },
  {
    label: "My Materials",
    icon: FileText,
    path: "/teacher/materials",
  },
  {
    label: "Profile",
    icon: UserRound,
    path: "/teacher/profile",
  },
];

const overviewStats = [
  {
    title: "Total Mind Maps",
    value: "24",
    description: "All your created materials",
    icon: Brain,
    color: "blue",
  },
  {
    title: "Published",
    value: "16",
    description: "Available in student library",
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "Drafts",
    value: "05",
    description: "Waiting for your review",
    icon: FileEdit,
    color: "amber",
  },
  {
    title: "Recently Updated",
    value: "03",
    description: "Updated this week",
    icon: Clock3,
    color: "cyan",
  },
];

const materials = [
  {
    title: "Chemical Reactions and Equations",
    subject: "Science",
    className: "Class 10",
    date: "Dec 05, 2026",
    status: "Published",
  },
  {
    title: "Real Numbers",
    subject: "Mathematics",
    className: "Class 10",
    date: "Dec 04, 2026",
    status: "Draft",
  },
  {
    title: "Life Processes",
    subject: "Science",
    className: "Class 10",
    date: "Dec 02, 2026",
    status: "Published",
  },
  {
    title: "Polynomials",
    subject: "Mathematics",
    className: "Class 9",
    date: "Nov 29, 2026",
    status: "Draft",
  },
];

export default function TeacherDashboardPage() {
  const { account } = useOutletContext<{ account: Account }>();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFF] text-slate-900">
      {/* Mobile overlay */}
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
          Workspace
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

        {/* Sidebar help card */}
        <div className="mt-auto rounded-2xl bg-blue-50 p-4">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
            <Sparkles size={21} />
          </div>

          <h3 className="font-semibold text-slate-900">
            AI Mind Map Generator
          </h3>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            Transform your study materials into visual learning experiences.
          </p>

          <Link
            to="/teacher/create-mind-map"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600"
          >
            Get started <ChevronRight size={16} />
          </Link>
        </div>
        <div className="mt-4"><SignOutButton /></div>
      </aside>

      {/* Main area */}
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
                Teacher Portal
              </p>
              <p className="text-xs text-slate-400">Content workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
              <Search size={17} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search materials..."
                className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400 md:w-48"
              />
            </div>

            <button
              aria-label="Notifications"
              className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"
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
                <p className="text-xs text-slate-400">Educator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-8">
          {/* Welcome section */}
          <section className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-blue-600">
                YOUR WORKSPACE
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Welcome back, {account.name}!
              </h1>

              <p className="mt-2 text-sm text-slate-500 md:text-base">
                Create, organize and publish visual learning materials.
              </p>
            </div>

            <Link
              to="/teacher/create-mind-map"
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Plus size={19} />
              Create Mind Map
            </Link>
          </section>

          {/* Overview cards */}
          <section className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {overviewStats.map((stat) => {
              const Icon = stat.icon;

              const iconColors: Record<string, string> = {
                blue: "bg-blue-50 text-blue-600",
                green: "bg-green-50 text-green-600",
                amber: "bg-amber-50 text-amber-600",
                cyan: "bg-cyan-50 text-cyan-600",
              };

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{stat.title}</p>

                      <h2 className="mt-3 text-3xl font-bold text-slate-900">
                        {stat.value}
                      </h2>
                    </div>

                    <div className={`rounded-xl p-3 ${iconColors[stat.color]}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-400">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </section>

          {/* Quick actions */}
          <section className="mb-10">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-900">
                Quick Actions
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Start creating your next learning resource.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Link
                to="/teacher/create-mind-map"
                className="group flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Brain size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">
                    Create Mind Map
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Generate maps using AI.
                  </p>
                </div>

                <ChevronRight
                  size={19}
                  className="text-slate-400 group-hover:text-blue-600"
                />
              </Link>

              <Link
                to="/teacher/upload-material"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                  <Upload size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">
                    Upload Material
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Add your study resources.
                  </p>
                </div>

                <ChevronRight
                  size={19}
                  className="text-slate-400 group-hover:text-blue-600"
                />
              </Link>

              <Link
                to="/teacher/materials"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <FileText size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">My Materials</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Manage your mind maps.
                  </p>
                </div>

                <ChevronRight
                  size={19}
                  className="text-slate-400 group-hover:text-blue-600"
                />
              </Link>
            </div>
          </section>

          {/* Recent materials */}
          <section className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Recent Materials
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your recently created mind maps.
                </p>
              </div>

              <Link
                to="/teacher/materials"
                className="flex items-center gap-1 text-sm font-semibold text-blue-600"
              >
                View all <ChevronRight size={17} />
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Table header */}
              <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400 md:grid">
                <span>Material</span>
                <span>Class</span>
                <span>Subject</span>
                <span>Last Updated</span>
                <span>Status</span>
              </div>

              {materials.map((material) => (
                <div
                  key={material.title}
                  className="grid gap-3 border-b border-slate-100 px-5 py-5 last:border-0 md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:items-center md:gap-4 md:px-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <BookOpen size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">
                        {material.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {material.subject}
                      </p>
                    </div>
                  </div>

                  <span className="text-sm text-slate-600">
                    {material.className}
                  </span>

                  <span className="text-sm text-slate-600">
                    {material.subject}
                  </span>

                  <span className="text-xs text-slate-400">
                    {material.date}
                  </span>

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        material.status === "Published"
                          ? "bg-green-50 text-green-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {material.status}
                    </span>

                    <Link
                      to="/teacher/materials"
                      aria-label={`View ${material.title}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                    >
                      <MoreHorizontal size={19} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom information card */}
          <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 md:p-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
                  <Sparkles size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Ready to create something new?
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                    Upload your CBSE study material, generate an interactive
                    mind map, review it and publish it for students.
                  </p>
                </div>
              </div>

              <Link
                to="/teacher/create-mind-map"
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Start Creating <ChevronRight size={18} />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
