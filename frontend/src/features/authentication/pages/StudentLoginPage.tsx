import AuthLayout from "../components/AuthLayout";
import LoginForm from "../components/LoginForm";
import { Link } from "react-router-dom";

export default function StudentLoginPage() {
  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Sign in to continue your learning journey with MindCBSE."
      mode="login"
    >
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-block text-sm font-medium text-blue-600"
        >
          ← Back to Home
        </Link>

        <LoginForm />
      </div>
    </AuthLayout>
  );
}
