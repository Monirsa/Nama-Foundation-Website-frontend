"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth";

const USER_STORAGE_KEY = "auth_user";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const bootstrapAuth = () => {
      if (typeof window === "undefined") {
        setLoading(false);
        return;
      }

      try {
        const storedToken = authService.getStoredToken();
        const storedUser = localStorage.getItem(USER_STORAGE_KEY);

        if (storedToken) {
          setToken(storedToken);
        }

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Error restoring auth state:", error);
      } finally {
        setLoading(false);
      }
    };

    bootstrapAuth();
  }, []);

  const persistUser = (userData) => {
    if (typeof window === "undefined") return;
    if (userData) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await authService.login({ email, password });
      const authToken =
        response?.access ||
        response?.token ||
        response?.data?.access ||
        response?.data?.token ||
        authService.getStoredToken();

      const userData =
        response?.user ||
        response?.data?.user ||
        response?.data?.data?.user ||
        null;

      if (authToken) {
        setToken(authToken);
      }

      if (userData) {
        setUser(userData);
        persistUser(userData);
      } else if (email) {
        const fallbackUser = { email };
        setUser(fallbackUser);
        persistUser(fallbackUser);
      }

      if (authToken) {
        return {
          success: true,
          message: response?.message || "Login successful",
        };
      }

      return {
        success: false,
        message: response?.message || "Login failed",
      };
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message:
          error?.data?.message ||
          error?.message ||
          "Network error. Please try again.",
      };
    }
  };

  const logout = () => {
    authService.logout();
    persistUser(null);
    setToken(null);
    setUser(null);
    router.push("/login");
  };

  const isAuthenticated = () => {
    return authService.isAuthenticated();
  };

  const isAdmin = () => {
    if (user && typeof user.is_admin !== "undefined") {
      return user.is_admin === true;
    }
    return !!token;
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      logout,
      isAuthenticated,
      isAdmin,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
