"use client";

// app/admin/layout.js
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./admin.css";
import Sidebar from "./component/sidebar";
import Topbar from "./component/topbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminLayout({ children }) {
  const [mounted, setMounted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);

    const checkAuth = () => {
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("access_token");

        if (token) {
          setIsAuthenticated(true);
          setIsLoading(false);
        } else {
          const currentPath = window.location.pathname;
          router.push(`/login?next=${encodeURIComponent(currentPath)}`);
        }
      }
    };

    checkAuth();

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        checkAuth();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [router]);

  useEffect(() => {
    if (!isAuthenticated) return;

    if (typeof document !== "undefined") {
      document.body.classList.add("admin-theme");

      return () => {
        document.body.classList.remove("admin-theme");
      };
    }
  }, [isAuthenticated]);

  if (!mounted || isLoading) {
    return (
      <div className="admin-theme min-h-screen bg-background flex items-center justify-center">
        <div className="admin-loading-card">
          <div className="admin-loading-spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="admin-theme min-h-screen bg-background">
        <div className="admin-shell">
          <Sidebar />

          <div className="admin-main-wrap">
            <Topbar />

            <main className="admin-main">
              <div className="admin-page-container">{children}</div>
            </main>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}