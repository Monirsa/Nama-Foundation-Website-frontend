// Shared helpers for the News feature (social posts + announcements).
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";

/** Fired after an admin action so the sidebar badge refreshes. */
export const NEWS_CHANGED_EVENT = "nama-news-changed";

export const NEWS_SOURCES = {
  announcement: { label: "Announcement", short: "NAMA", color: "#c9a42a" },
  facebook: { label: "Facebook", short: "Facebook", color: "#1877f2" },
  instagram: { label: "Instagram", short: "Instagram", color: "#d62976" },
  youtube: { label: "YouTube", short: "YouTube", color: "#ff0000" },
};

export const formatNewsDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

export const timeAgo = (iso) => {
  if (!iso) return "never";
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 48) return `${hours} h ago`;
  return `${Math.round(hours / 24)} days ago`;
};

/** apiClient throws Error("HTTP 422: {json}"); pull the JSON back out. */
export const parseApiError = (error) => {
  const match = String(error?.message || "").match(/^HTTP (\d+): ([\s\S]*)$/);
  if (!match) return { status: 0, message: error?.message || "Something went wrong" };
  let body = {};
  try {
    body = JSON.parse(match[2]);
  } catch {
    body = {};
  }
  return {
    status: Number(match[1]),
    message: body.message || `Request failed (${match[1]})`,
    errors: body.errors || {},
  };
};

/** Make sure the admin token is on the shared client before admin calls. */
export const withAdminToken = () => {
  const token = authService.getStoredToken();
  if (token) apiClient.setToken(token);
  return apiClient;
};
