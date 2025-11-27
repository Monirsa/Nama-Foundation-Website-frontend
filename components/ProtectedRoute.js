"use client";

import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated()) {
        window.location.href = "/login";
        return;
      }

      if (requireAdmin && !isAdmin()) {
        window.location.href = "/login";
        return;
      }
    }
  }, [isAuthenticated, isAdmin, loading, requireAdmin]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render children if not authenticated
  if (!isAuthenticated() || (requireAdmin && !isAdmin())) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
