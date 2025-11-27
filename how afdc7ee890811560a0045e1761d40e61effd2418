"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth";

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

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedToken = localStorage.getItem("auth_token");
        const storedUser = localStorage.getItem("auth_user");

        console.log("Checking auth on mount:", {
          storedToken: !!storedToken,
          storedUser: !!storedUser,
        });

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
        setLoading(false);
      } catch (error) {
        console.error("Error checking auth:", error);
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      console.log("Attempting login with:", { email });
      
      const data = await authService.login(email, password);
      console.log("Login response data:", data);

      if (data.success && data.data?.token) {
        const { user: userData, token: authToken } = data.data;

        // Store in localStorage
        localStorage.setItem("auth_token", authToken);
        localStorage.setItem("auth_user", JSON.stringify(userData));

        // Update state
        setToken(authToken);
        setUser(userData);

        console.log("Login successful, user data:", userData);
        console.log("Token stored:", authToken);

        return { success: true, message: data.message };
      } else {
        console.log("Login failed:", data);
        return {
          success: false,
          message: data.message || data.error || "Login failed",
        };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message: error.data?.message || error.message || "Network error. Please try again.",
      };
    }
  };

  const logout = () => {
    // Use API client logout
    authService.logout();

    // Clear state
    setToken(null);
    setUser(null);

    // Redirect to login
    router.push("/login");
  };

  const isAuthenticated = () => {
    return !!(token && user);
  };

  const isAdmin = () => {
    return user?.is_admin === true;
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
