// services/auth.js
import { apiClient } from "@/lib/api-client";

export const authService = {
  login: async (credentials) => {
    try {
      // Get CSRF token before login
      await apiClient.getCsrfToken();

      const response = await apiClient.post("/auth/login", credentials);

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

      if (accessToken && typeof window !== "undefined") {
        apiClient.setToken(accessToken);
        // Store token in localStorage
        localStorage.setItem("access_token", accessToken);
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
      }

      return response;
    } catch (error) {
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
      authService.logout();
      throw error;
    }
  },
};
