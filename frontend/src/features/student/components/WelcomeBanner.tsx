import { useOutletContext } from "react-router-dom";
import type { Account } from "../../../services/api";

export default function WelcomeBanner() {
  const { account } = useOutletContext<{ account: Account }>();
  return (
    <section className="py-2">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
        Welcome, <span className="text-blue-600">{account.name.split(/\s+/)[0]}!</span>
      </h1>

      <p className="mt-2 text-sm text-slate-600 md:text-base">
        Explore your mind maps, bookmarked concepts and recent learning.
      </p>
    </section>
  );
}
