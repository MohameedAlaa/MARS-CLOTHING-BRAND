import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SIGNED_OUT } from "../services/api";
import authService from "../services/authService";
import tokens from "../services/tokens";
import { errorMessage } from "../lib/errors";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(tokens.access));
  // Set when a saved session could not be checked, e.g. while offline.
  const [error, setError] = useState(null);

  const restoreSession = useCallback(async () => {
    if (!tokens.access) return;
    setLoading(true);
    setError(null);
    try {
      setUser(await authService.getMe());
    } catch (err) {
      // An invalid session was already cleared by the API client. Anything
      // else is temporary, so the shopper stays signed in and can retry.
      if (tokens.access) setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    tokens.clear();
    setUser(null);
    setError(null);
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  useEffect(() => {
    window.addEventListener(SIGNED_OUT, logout);
    return () => window.removeEventListener(SIGNED_OUT, logout);
  }, [logout]);

  const enter = useCallback(async (answer) => {
    tokens.save(answer);
    setUser(await authService.getMe());
    setError(null);
  }, []);
  const login = useCallback(async (data) => enter(await authService.login(data)), [enter]);
  const register = useCallback(async (data) => enter(await authService.register(data)), [enter]);

  const value = useMemo(
    () => ({ user, loading, error, login, register, logout, retry: restoreSession }),
    [user, loading, error, login, register, logout, restoreSession],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
