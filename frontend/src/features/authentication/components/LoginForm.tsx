import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";
import api, { apiError, type Account, type Role } from "../../../services/api";
import PasswordInput from "./PasswordInput";

export default function LoginForm({ role = "student" }: { role?: Role }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    setPending(true);
    try {
      const { data } = await api.post<Account>("/auth/login", formData);
      navigate(`/${data.role}/dashboard`, { replace: true });
    } catch (err) {
      setError(apiError(err, "Unable to sign in. Please try again."));
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Email Address
        </label>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
          <Mail size={19} className="text-slate-400" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="h-12 w-full bg-transparent text-sm outline-none"
            required
          />
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-700">
            Password
          </label>

        </div>

        <PasswordInput
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
      >
        {pending ? "Signing in…" : "Sign In"}
        <ArrowRight size={18} />
      </button>

      <p className="text-center text-sm text-slate-600">
        Don't have an account?{" "}
        <Link
          to={`/${role}/register`}
          className="font-semibold text-blue-600 hover:underline"
        >
          Create account
        </Link>
      </p>
    </form>
  );
}
