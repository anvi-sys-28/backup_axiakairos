import { useEffect, useState } from "react";
import AuthSectionOne from "@/components/ui/auth-section-1";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { clearStoredAdminSession, getStoredAdminToken } from "@/lib/api";

export function AdminPage() {
  const [token, setToken] = useState<string | null>(() => getStoredAdminToken());

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Axia Kairos® | Content Studio & Admin";
  }, []);

  const handleLogout = () => {
    clearStoredAdminSession();
    setToken(null);
  };

  if (!token) {
    return (
      <AuthSectionOne
        onSuccess={(tok) => {
          setToken(tok);
        }}
      />
    );
  }

  return <AdminDashboard token={token} onLogout={handleLogout} />;
}
