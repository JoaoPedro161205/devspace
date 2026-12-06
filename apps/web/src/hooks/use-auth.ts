"use client";

import { useCallback, useEffect, useState } from "react";
import { clearStoredToken, getStoredToken, setStoredToken } from "@/lib/auth";
import { currentUser, type User } from "@/lib/mock-data";

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

/**
 * Minimal client-side auth hook. Backed by mock data for now — swap the
 * internals for real API calls once the auth service is wired up.
 */
export function useAuth() {
  const [state, setState] = useState<AuthState>({ user: null, isAuthenticated: false, isLoading: true });

  useEffect(() => {
    const token = getStoredToken();
    setState({ user: token ? currentUser : null, isAuthenticated: Boolean(token), isLoading: false });
  }, []);

  /** Signature kept close to a real auth API even though the mock ignores the arguments. */
  const login = useCallback(async (..._args: [email: string, password: string]) => {
    void _args;
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStoredToken("mock-token");
    setState({ user: currentUser, isAuthenticated: true, isLoading: false });
  }, []);

  const register = useCallback(async (..._args: [name: string, email: string, password: string]) => {
    void _args;
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStoredToken("mock-token");
    setState({ user: currentUser, isAuthenticated: true, isLoading: false });
  }, []);

  const logout = useCallback(() => {
    clearStoredToken();
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  return { ...state, login, register, logout };
}
