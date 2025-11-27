// services/auth.js
import { apiClient } from "@/lib/api-client";

export const authService = {
  login: async (credentials) => {
    try {
      console.log("Auth service login called with:", credentials);

      // Get CSRF token before login
      await apiClient.getCsrfToken();

      const response = await apiClient.post("/auth/login", credentials);
      console.log("Login response:", response);

      // Handle different response structures
      let accessToken =
        response.access ||
        response.data?.access_token ||
        response.data?.access ||
        response.data?.token;
      let refreshToken =
        response.refresh ||
        response.data?.refresh_token ||
        response.data?.refresh;

      console.log("Extracted access token:", accessToken);
      console.log("Extracted refresh token:", refreshToken);

      if (accessToken && typeof window !== "undefined") {
        console.log("Setting token:", accessToken);
        apiClient.setToken(accessToken);
        // Store token in localStorage
        localStorage.setItem("access_token", accessToken);
        console.log("Token saved to localStorage");
        // Also set cookie for middleware compatibility
        document.cookie = `access=${accessToken}; path=/; max-age=${
          7 * 24 * 60 * 60
        }; SameSite=Lax`;
        if (refreshToken) {
          localStorage.setItem("refresh_token", refreshToken);
          document.cookie = `refresh=${refreshToken}; path=/; max-age=${
            30 * 24 * 60 * 60
          }; SameSite=Lax`;
        }
      } else {
        console.error("No access token found in response:", response);
      }

      return response;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  },

  logout: () => {
    apiClient.setToken(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      // Clear CSRF token
      apiClient.clearCsrfToken();
      // Clear cookies
      document.cookie =
        "access=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      document.cookie =
        "refresh=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
  },

  getStoredToken: () => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("access_token");
      if (token) {
        apiClient.setToken(token);
      }
      return token;
    }
    return null;
  },

  isAuthenticated: () => {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem("access_token");
    }
    return false;
  },

  refreshToken: async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token");
      if (!refreshToken) {
        throw new Error("No refresh token available");
      }

      const response = await apiClient.post("/auth/refresh", {
        refresh: refreshToken,
      });

      if (response.access) {
        apiClient.setToken(response.access);
        localStorage.setItem("access_token", response.access);
        return response.access;
      }
    } catch (error) {
      console.error("Token refresh error:", error);
      authService.logout();
      throw error;
    }
  },
};
