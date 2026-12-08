import { LogOut } from "lucide-react";
import { useOutletContext } from "react-router-dom";

export default function SignOutButton() {
  const { signOut, signingOut, logoutError } = useOutletContext<{
    signOut: () => Promise<void>;
    signingOut: boolean;
    logoutError: string;
  }>();

  return (
    <div className="space-y-2">
      {logoutError && <p role="alert" className="text-sm text-red-700">{logoutError}</p>}
      <button
        type="button"
        disabled={signingOut}
        onClick={() => void signOut()}
        className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-60"
      >
        <LogOut size={19} aria-hidden="true" />
        {signingOut ? "Signing out…" : "Sign out"}
      </button>
    </div>
  );
}
