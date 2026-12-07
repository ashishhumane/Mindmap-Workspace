import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, User } from "lucide-react";
import api, { apiError } from "../../../services/api";
import AuthLayout from "../components/AuthLayout";
import PasswordInput from "../components/PasswordInput";

export default function TeacherRegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const fields = new FormData(e.currentTarget);
    const name = String(fields.get("fullName") ?? "").trim();
    const password = String(fields.get("password") ?? "");
    if (!name) {
      setError("Enter your full name.");
      return;
    }
    if (password.length < 12 || password.length > 128) {
      setError("Use a password with 12 to 128 characters.");
      return;
    }
    if (password !== fields.get("confirmPassword")) {
      setError("Passwords do not match.");
      return;
    }

    setPending(true);
    try {
      await api.post("/teachers/register", {
        name,
        email: String(fields.get("email") ?? "").trim(),
        password,
        teacher_code: String(fields.get("teacher_code") ?? ""),
      });
      navigate("/teacher/login", { replace: true });
    } catch (err) {
      setError(apiError(err, "Unable to create the account. Check your details and try again."));
    } finally {
      setPending(false);
    }
  };

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <AuthLayout
      title="Create Teacher Account"
      subtitle="Join MindCBSE and make learning more visual for students."
      mode="register"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Full Name
          </label>

          <div className="relative">
            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              name="fullName"
              maxLength={100}
              placeholder="Enter your full name"
              required
              autoComplete="name"
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
              autoComplete="email"
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="teacher-code" className="mb-2 block text-sm font-semibold text-slate-700">
            Teacher Registration Code
          </label>
          <input
            id="teacher-code"
            name="teacher_code"
            type="password"
            maxLength={256}
            required
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Password
          </label>
          <PasswordInput
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Confirm Password
          </label>

          <PasswordInput
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
          />
        </div>

        <div className="flex items-start gap-2 pt-1">
          <input
            id="terms"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 rounded border-slate-300 accent-blue-600"
          />
          <label htmlFor="terms" className="text-sm leading-5 text-slate-600">
            I agree to the{" "}
            <Link to="/terms" className="font-medium text-blue-600">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="font-medium text-blue-600">
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="h-12 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
        >
          {pending ? "Creating account…" : "Create Teacher Account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          to="/teacher/login"
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
