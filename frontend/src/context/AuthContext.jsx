import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SIGNED_OUT } from "../services/api";
import authService from "../services/authService";
import tokens from "../services/tokens";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(tokens.access));

  const logout = useCallback(() => {
    tokens.clear();
    setUser(null);
  }, []);

  useEffect(() => {
    if (!tokens.access) return;
    // An invalid session is cleared by the API client. Anything else is
    // temporary, and the shop works without an account meanwhile.
    authService
      .getMe()
      .then(setUser)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    window.addEventListener(SIGNED_OUT, logout);
    return () => window.removeEventListener(SIGNED_OUT, logout);
  }, [logout]);

  const enter = useCallback(async (answer) => {
    tokens.save(answer);
    setUser(await authService.getMe());
  }, []);
  const login = useCallback(async (data) => enter(await authService.login(data)), [enter]);
  const register = useCallback(async (data) => enter(await authService.register(data)), [enter]);

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading, login, register, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
