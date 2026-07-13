"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { PublicUser } from "@/types";
import {
  LoginInput,
  RegisterInput,
  UserService,
} from "@/services/UserService";

interface AuthContextValue {
  user: PublicUser | null;
  loading: boolean;
  login: (input: LoginInput) => PublicUser;
  register: (input: RegisterInput) => PublicUser;
  logout: () => void;
  refresh: () => void;
  setUser: (user: PublicUser | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [loading, setLoading] = useState(true);

  // localStorage is browser-only — read the session after mount.
  useEffect(() => {
    setUser(UserService.getCurrentUser());
    setLoading(false);
  }, []);

  const login = useCallback((input: LoginInput) => {
    const u = UserService.login(input);
    setUser(u);
    return u;
  }, []);

  const register = useCallback((input: RegisterInput) => {
    const u = UserService.register(input);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    UserService.logout();
    setUser(null);
  }, []);

  const refresh = useCallback(() => {
    setUser(UserService.getCurrentUser());
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, login, register, logout, refresh, setUser }),
    [user, loading, login, register, logout, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
