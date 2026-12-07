import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import LoginForm from "../components/LoginForm";

export default function TeacherLoginPage() {
  return (
    <AuthLayout
      title="Welcome Back, Teacher!"
      subtitle="Sign in to create and manage your learning mind maps."
      mode="login"
    >
      <LoginForm role="teacher" />
      <Link
        to="/portal-selection"
        className="mt-5 block text-center text-sm text-slate-500 hover:text-blue-600"
      >
        ← Back to portal selection
      </Link>
    </AuthLayout>
  );
}
