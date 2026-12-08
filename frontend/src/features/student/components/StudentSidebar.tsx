import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Brain,
  LayoutDashboard,
  Network,
  Bookmark,
  UserRound,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
  { label: "Mind Maps", path: "/student/mind-maps", icon: Network },
  { label: "Bookmarks", path: "/student/bookmarks", icon: Bookmark },
  { label: "Profile", path: "/student/profile", icon: UserRound },
];

export default function StudentSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Replace with your authentication logout service.
    navigate("/student/login");
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-white p-2 shadow-md md:hidden"
        aria-label="Open navigation"
      >
        <Menu size={22} />
      </button>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-slate-100 bg-white px-4 py-6 transition-transform duration-300 md:w-[290px] md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="mb-12 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <Brain className="h-9 w-9 text-blue-600" strokeWidth={2} />

            <span className="text-[25px] font-extrabold tracking-tight text-slate-900">
              Mind<span className="text-blue-600">CBSE</span>
            </span>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden"
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-3">
          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={label}
              to={path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-5 py-3.5 text-[16px] font-semibold transition ${
                  isActive
                    ? "bg-blue-100 text-blue-700"
                    : "text-slate-800 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <Icon size={23} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3.5 font-semibold text-slate-800 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={21} />
          Logout
        </button>
      </aside>
    </>
  );
}
