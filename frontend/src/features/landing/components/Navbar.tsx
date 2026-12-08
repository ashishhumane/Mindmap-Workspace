import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between px-8 py-3">
      {/* Logo */}
      <Link to="/" className="text-2xl font-extrabold text-slate-900">
        Mind<span className="text-blue-600">CBSE</span>
      </Link>

      {/* Navigation Links */}
      {/* <div className="hidden items-center gap-8 md:flex">
        <Link to="/" className="text-slate-700 hover:text-blue-600">
          Home
        </Link>

        <a href="/#features" className="text-slate-700 hover:text-blue-600">
          Features
        </a>

        <a href="/#how-it-works" className="text-slate-700 hover:text-blue-600">
          How It Works
        </a>

        <a href="/#portals" className="text-slate-700 hover:text-blue-600">
          Portals
        </a>
      </div> */}

      {/* Actions */}
      <div className="flex items-center gap-5">
        <button
          onClick={() => navigate("/portal-selection")}
          className="font-semibold text-slate-800 hover:text-blue-600"
        >
          Sign In
        </button>

        <button
          onClick={() => navigate("/portal-selection")}
          className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Get Started Free
        </button>
      </div>
    </nav>
  );
}
