// Simple client-side admin session. The password is verified server-side once;
// on success we remember the password locally and use it for subsequent writes.
// This is a lightweight gate for a personal portfolio, NOT real authentication.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { verifyAdminPassword } from "@/lib/activities.functions";

const STORAGE_KEY = "portfolio.admin.pw";

interface AdminCtx {
  isAdmin: boolean;
  password: string | null;
  login: (password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

const Ctx = createContext<AdminCtx | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [password, setPassword] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored) setPassword(stored);
  }, []);

  const login = useCallback(async (pw: string) => {
    try {
      await verifyAdminPassword({ data: { password: pw } });
      window.sessionStorage.setItem(STORAGE_KEY, pw);
      setPassword(pw);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Invalid password" };
    }
  }, []);

  const logout = useCallback(() => {
    window.sessionStorage.removeItem(STORAGE_KEY);
    setPassword(null);
  }, []);

  const value = useMemo<AdminCtx>(
    () => ({ isAdmin: !!password, password, login, logout }),
    [password, login, logout],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdmin() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
  return ctx;
}
