import SignOutButton from "../components/SignOutButton";
import { useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";
import api, { apiError, type Account } from "../../../services/api";

export default function ProfilePage() {
  const { account, setAccount } = useOutletContext<{
    account: Account;
    setAccount: (account: Account) => void;
  }>();
  const navigate = useNavigate();
  const [name, setName] = useState(account.name);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    setError("");
    setPending(true);
    try {
      const { data } = await api.patch<Account>(`/${account.role}s/me`, { name: name.trim() });
      setAccount(data);
      setName(data.name);
      setSaved(true);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        navigate(`/${account.role}/login`, { replace: true });
      } else {
        setError(apiError(err, "Unable to save your profile. Check your name and try again."));
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto max-w-lg space-y-5 p-6">
      <Link to={`/${account.role}/dashboard`} className="text-blue-700">Back to dashboard</Link>
      <h1 className="text-2xl font-bold">Your profile</h1>
      <p>{account.email}</p>
      {account.grade && <p>Class {account.grade}</p>}
      <form className="space-y-3" onSubmit={save}>
        <label htmlFor="profile-name" className="block">Display name</label>
        <input
          id="profile-name"
          className="block w-full rounded-lg border border-slate-300 px-3 py-2"
          value={name}
          onChange={(event) => { setName(event.target.value); setSaved(false); }}
          maxLength={100}
          required
        />
        {error && <p role="alert" className="text-red-600">{error}</p>}
        {saved && <p role="status">Profile saved.</p>}
        <button type="submit" disabled={pending} className="rounded-lg bg-blue-600 px-4 py-2 text-white">
          {pending ? "Saving…" : "Save name"}
        </button>
      </form>
      <SignOutButton />
    </main>
  );
}
