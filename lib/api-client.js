// lib/api-client.js
class ApiClient {
  constructor() {
    this.baseURL =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000/api/v1";
    this.token = null;
  }

  setToken(token) {
    this.token = token;
  }

  getHeaders() {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    // Add CSRF token from localStorage if available
    const csrfToken = this.getCsrfTokenFromStorage();
    if (csrfToken) {
      headers["X-CSRF-TOKEN"] = csrfToken;
    }

    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    // Get CSRF token for non-GET requests
    if (options.method && options.method !== "GET") {
      console.log(
        `Getting CSRF token for ${options.method} request to ${endpoint}`
      );
      const csrfSuccess = await this.getCsrfToken();
      if (!csrfSuccess) {
        console.warn("CSRF token fetch failed, proceeding anyway...");
      }
    }

    const config = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    };

    console.log(`Making ${options.method || "GET"} request to:`, url);
    console.log("Request headers:", config.headers);

    try {
      const response = await fetch(url, {
        ...config,
        credentials: "include", // Include cookies for session
      });

      console.log(`Response status: ${response.status}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API Error ${response.status}:`, errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      // Handle different response types
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        console.log("Response data:", data);
        return data;
      }

      return await response.text();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  async getCsrfToken() {
    try {
      // First check if we already have a valid CSRF token in localStorage
      const existingToken = localStorage.getItem("csrf_token");
      if (existingToken) {
        console.log("Using existing CSRF token from localStorage");
        return true;
      }

      // Extract base URL (remove /api/v1 if present) for CSRF endpoint
      let csrfBaseUrl = this.baseURL;
      // Remove /api/v1 or /api from the end if present
      csrfBaseUrl = csrfBaseUrl
        .replace(/\/api\/v\d+$/, "")
        .replace(/\/api$/, "");
      const csrfUrl = `${csrfBaseUrl}/sanctum/csrf-cookie`;

      const response = await fetch(csrfUrl, {
        method: "GET",
        credentials: "include",
      });

      if (response.ok) {
        console.log("CSRF cookie set successfully");

        // Extract CSRF token from cookies and store in localStorage
        const csrfToken = this.extractCsrfTokenFromCookies();
        if (csrfToken) {
          localStorage.setItem("csrf_token", csrfToken);
          console.log("CSRF token stored in localStorage:", csrfToken);
        }

        return true;
      }
      throw new Error("Failed to get CSRF token");
    } catch (error) {
      console.warn("Could not set CSRF cookie:", error);
      return false;
    }
  }

  extractCsrfTokenFromCookies() {
    const cookies = document.cookie.split(";");
    const xsrfToken = cookies.find((cookie) =>
      cookie.trim().startsWith("XSRF-TOKEN=")
    );
    if (xsrfToken) {
      const token = xsrfToken.split("=")[1];
      console.log("XSRF-TOKEN cookie found:", token);
      return token;
    } else {
      console.warn("XSRF-TOKEN cookie not found in:", document.cookie);
      return null;
    }
  }

  getCsrfTokenFromStorage() {
    return localStorage.getItem("csrf_token");
  }

  clearCsrfToken() {
    localStorage.removeItem("csrf_token");
    console.log("CSRF token cleared from localStorage");
  }

  // Convenience methods
  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: "GET" });
  }

  post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  patch(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: "DELETE" });
  }

  // For file uploads (FormData) - POST
  async postFormData(endpoint, formData, options = {}) {
    // Get CSRF token for FormData requests
    console.log("Getting CSRF token for FormData request to", endpoint);
    const csrfSuccess = await this.getCsrfToken();
    if (!csrfSuccess) {
      console.warn("CSRF token fetch failed, proceeding anyway...");
    }

    const headers = {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    // Add CSRF token from localStorage if available
    const csrfToken = this.getCsrfTokenFromStorage();
    if (csrfToken) {
      headers["X-CSRF-TOKEN"] = csrfToken;
    }

    const url = `${this.baseURL}${endpoint}`;
    console.log(`Making POST FormData request to:`, url);
    console.log("Request headers:", headers);

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData,
        headers: {
          ...headers,
          ...options.headers,
          // Don't set Content-Type for FormData
        },
        credentials: "include", // Include cookies for session
      });

      console.log(`Response status: ${response.status}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API Error ${response.status}:`, errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      // Handle different response types
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        console.log("Response data:", data);
        return data;
      }

      return await response.text();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  // For file uploads (FormData) - PUT
  async putFormData(endpoint, formData, options = {}) {
    // Get CSRF token for FormData requests
    console.log("Getting CSRF token for FormData request to", endpoint);
    const csrfSuccess = await this.getCsrfToken();
    if (!csrfSuccess) {
      console.warn("CSRF token fetch failed, proceeding anyway...");
    }

    const headers = {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    // Add CSRF token from localStorage if available
    const csrfToken = this.getCsrfTokenFromStorage();
    if (csrfToken) {
      headers["X-CSRF-TOKEN"] = csrfToken;
    }

    const url = `${this.baseURL}${endpoint}`;
    console.log(`Making PUT FormData request to:`, url);
    console.log("Request headers:", headers);

    try {
      const response = await fetch(url, {
        method: "PUT",
        body: formData,
        headers: {
          ...headers,
          ...options.headers,
          // Don't set Content-Type for FormData
        },
        credentials: "include", // Include cookies for session
      });

      console.log(`Response status: ${response.status}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API Error ${response.status}:`, errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      // Handle different response types
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        console.log("Response data:", data);
        return data;
      }

      return await response.text();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient();
