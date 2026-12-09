"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  Users,
  Mail,
  BookOpen,
  LayoutDashboard,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { toast as sonnerToast } from "sonner";

const navigation = [
  {
    name: "Events",
    href: "/admin/events",
    icon: Calendar,
    description: "Manage events",
  },
  {
    name: "Journals",
    href: "/admin/journal",
    icon: BookOpen,
    description: "Manage articles",
  },
  {
    name: "Application",
    href: "/admin/application",
    icon: Users,
    description: "View applications",
  },
  {
    name: "Contact Requests",
    href: "/admin/contactus",
    icon: Mail,
    description: "User messages",
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const handleLogout = () => {
    sonnerToast.success("Logged out successfully", {
      description: "You have been logged out of the admin panel.",
    });

    logout();
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <div className="admin-sidebar-logo-wrap">
          <img
            src="/img/logo-2.png"
            alt="NAMA Foundation"
            className="admin-sidebar-logo"
          />
        </div>

        <div className="admin-sidebar-title">
          <div className="admin-sidebar-title-icon">
            <LayoutDashboard className="h-4 w-4" />
          </div>

          <div>
            <h2>NAMA Admin</h2>
            <p>CMS Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="admin-sidebar-nav">
        <p className="admin-sidebar-label">Management</p>

        {navigation.map((item) => {
          const active =
            pathname === item.href || pathname?.startsWith(item.href + "/");

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn("admin-sidebar-link", active && "active")}
            >
              <span className="admin-sidebar-link-icon">
                <item.icon className="h-5 w-5" />
              </span>

              <span className="admin-sidebar-link-text">
                <strong>{item.name}</strong>
                <small>{item.description}</small>
              </span>

              <ChevronRight className="admin-sidebar-arrow h-4 w-4" />
            </Link>
          );
        })}
      </nav>

      <div className="admin-sidebar-footer admin-sidebar-footer-simple">
        <button className="admin-sidebar-logout" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}