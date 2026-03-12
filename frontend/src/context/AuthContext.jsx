import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem("arogyamitra_theme") || "dark");

  useEffect(() => {
    const token = authService.getToken();
    const storedUser = authService.getStoredUser();

    if (token && storedUser) {
      setUser(storedUser);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("arogyamitra_theme", theme);
  }, [theme]);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    authService.setSession(data.token, data.user);
    setUser(data.user);
    toast.success("Welcome back.");
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    authService.setSession(data.token, data.user);
    setUser(data.user);
    toast.success("Account created.");
  };

  const logout = () => {
    authService.clearSession();
    setUser(null);
    toast.success("Logged out.");
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      theme,
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark"))
    }),
    [loading, theme, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
