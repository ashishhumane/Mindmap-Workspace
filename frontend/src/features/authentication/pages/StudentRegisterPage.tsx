import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, School } from "lucide-react";
import api, { apiError } from "../../../services/api";
import AuthLayout from "../components/AuthLayout";
import PasswordInput from "../components/PasswordInput";

export default function StudentRegister() {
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
      await api.post("/students/register", {
        name,
        email: String(fields.get("email") ?? "").trim(),
        password,
        grade: Number(fields.get("class")),
      });
      navigate("/student/login", { replace: true });
    } catch (err) {
      setError(apiError(err, "Unable to create the account. Check your details and try again."));
    } finally {
      setPending(false);
    }
  };

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    class: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <AuthLayout
      mode="register"
      title="Create your account"
      subtitle="Join MindCBSE and make learning more visual."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Full Name
          </label>

          <div className="relative">
            <User
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />

            <input
              type="text"
              name="fullName"
              maxLength={100}
              placeholder="Enter your full name"
              autoComplete="name"
              required
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
          </label>

          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Class */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select Your Class
          </label>

          <div className="relative">
            <School
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />

            <select
              name="class"
              required
              defaultValue=""
              className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="" disabled>
                Choose your class
              </option>
              <option value="9">Class 9</option>
              <option value="10">Class 10</option>
            </select>
          </div>
        </div>

        {/* Password */}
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

        {/* Confirm Password */}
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

        {/* Terms */}
        <label className="flex cursor-pointer items-start gap-3 py-2 text-sm leading-5 text-slate-600">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
          />
          <span>
            I agree to the{" "}
            <Link
              to="/terms"
              className="font-semibold text-blue-600 hover:underline"
            >
              Terms and Conditions
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy"
              className="font-semibold text-blue-600 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        {/* Submit */}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          {pending ? "Creating account…" : "Create Student Account"}
        </button>

        {/* Login */}
        <p className="pt-2 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            to="/student/login"
            className="font-bold text-blue-600 hover:underline"
          >
            Sign In
          </Link>
        </p>

        <div className="border-t border-slate-200 pt-4 text-center">
          <Link
            to="/portal-selection"
            className="text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            ← Switch Portal
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
