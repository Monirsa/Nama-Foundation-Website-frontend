// lib/api-client.js

class ApiClient {
  constructor() {
    // Production API URL
    this.baseURL =
      process.env.NEXT_PUBLIC_BACK_END ||
      "https://api.namafoundation.org";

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

    const csrfToken = this.getCsrfTokenFromStorage();

    if (csrfToken) {
      headers["X-CSRF-TOKEN"] = csrfToken;
    }

    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    if (options.method && options.method !== "GET") {
      await this.getCsrfToken();
    }

    const config = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, {
        ...config,
        credentials: "include",
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      }

      return await response.text();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  async getCsrfToken() {
    try {
      const existingToken = localStorage.getItem("csrf_token");

      if (existingToken) {
        return true;
      }

      let csrfBaseUrl = this.baseURL;

      csrfBaseUrl = csrfBaseUrl
        .replace(/\/api\/v\d+$/, "")
        .replace(/\/api$/, "");

      const csrfUrl = `${csrfBaseUrl}/sanctum/csrf-cookie`;

      const response = await fetch(csrfUrl, {
        method: "GET",
        credentials: "include",
      });

      if (response.ok) {
        const csrfToken = this.extractCsrfTokenFromCookies();

        if (csrfToken) {
          localStorage.setItem("csrf_token", csrfToken);
        }

        return true;
      }

      throw new Error("Failed to get CSRF token");
    } catch (error) {
      console.error("CSRF Error:", error);
      return false;
    }
  }

  extractCsrfTokenFromCookies() {
    const cookies = document.cookie.split(";");

    const xsrfToken = cookies.find((cookie) =>
      cookie.trim().startsWith("XSRF-TOKEN=")
    );

    if (xsrfToken) {
      return xsrfToken.split("=")[1];
    }

    return null;
  }

  getCsrfTokenFromStorage() {
    return localStorage.getItem("csrf_token");
  }

  clearCsrfToken() {
    localStorage.removeItem("csrf_token");
  }

  // GET
  get(endpoint, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "GET",
    });
  }

  // POST
  post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // PUT
  put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  // PATCH
  patch(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  // DELETE
  delete(endpoint, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "DELETE",
    });
  }

  // POST FormData
  async postFormData(endpoint, formData, options = {}) {
    await this.getCsrfToken();

    const headers = {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const csrfToken = this.getCsrfTokenFromStorage();

    if (csrfToken) {
      headers["X-CSRF-TOKEN"] = csrfToken;
    }

    const url = `${this.baseURL}${endpoint}`;

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData,
        headers: {
          ...headers,
          ...options.headers,
        },
        credentials: "include",
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      }

      return await response.text();
    } catch (error) {
      console.error("POST FormData Error:", error);
      throw error;
    }
  }

  // PUT FormData
  async putFormData(endpoint, formData, options = {}) {
    await this.getCsrfToken();

    const headers = {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const csrfToken = this.getCsrfTokenFromStorage();

    if (csrfToken) {
      headers["X-CSRF-TOKEN"] = csrfToken;
    }

    const url = `${this.baseURL}${endpoint}`;

    try {
      const response = await fetch(url, {
        method: "PUT",
        body: formData,
        headers: {
          ...headers,
          ...options.headers,
        },
        credentials: "include",
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      }

      return await response.text();
    } catch (error) {
      console.error("PUT FormData Error:", error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient();