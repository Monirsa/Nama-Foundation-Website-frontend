"use client";

// app/admin/layout.js
import "./admin.css";
import Sidebar from "./component/sidebar";
import Topbar from "./component/topbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminLayout({ children }) {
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
