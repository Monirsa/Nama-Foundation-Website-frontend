"use client";

// app/admin/layout.js
"use client";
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
        console.log("Admin layout checking auth, token:", token);
        if (token) {
          console.log("Token found, user is authenticated");
          setIsAuthenticated(true);
          setIsLoading(false);
        } else {
          console.log("No token found, redirecting to login");
          // Redirect to login with current path as next parameter
          const currentPath = window.location.pathname;
          router.push(`/login?next=${encodeURIComponent(currentPath)}`);
        }
      }
    };

    // Check auth immediately
    checkAuth();

    // Also check auth when the page becomes visible (in case user came back from login)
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

  // Apply admin theme variables to overlays rendered in portals (e.g., dropdowns)
  useEffect(() => {
    if (!isAuthenticated) return;

    if (typeof document !== "undefined") {
      document.body.classList.add("admin-theme");
      return () => {
        document.body.classList.remove("admin-theme");
      };
    }
  }, [isAuthenticated]);

  // Show loading during SSR and initial client-side hydration
  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="admin-theme min-h-screen bg-background">
        <div className="flex h-[100svh]">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-auto p-6">{children}</main>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
