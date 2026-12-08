import { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import api, { apiError, type Account, type Role } from "../../../services/api";

export default function PortalSession({ role }: { role: Role }) {
  const [account, setAccount] = useState<Account | null>();
  const [loadError, setLoadError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    api.get<Account>("/auth/me", { signal: controller.signal })
      .then(({ data }) => setAccount(data))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          setAccount(null);
        } else {
          setLoadError("Unable to check your session. Reload the page to try again.");
        }
      });
    return () => controller.abort();
  }, []);

  async function signOut() {
    setSigningOut(true);
    setLogoutError("");
    try {
      await api.post("/auth/logout");
      navigate(`/${role}/login`, { replace: true });
    } catch (error) {
      setLogoutError(apiError(error, "Unable to sign out. Please try again."));
    } finally {
      setSigningOut(false);
    }
  }

  if (loadError) return <p role="alert" className="p-6">{loadError}</p>;
  if (account === undefined) return <p role="status" className="p-6">Checking your session…</p>;
  if (account === null) return <Navigate to={`/${role}/login`} replace />;
  if (account.role !== role) return <Navigate to={`/${account.role}/dashboard`} replace />;

  return <Outlet context={{ account, setAccount, signOut, signingOut, logoutError }} />;
}
