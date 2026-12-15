"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Calendar,
  Users,
  Mail,
  BookOpen,
  LayoutDashboard,
  LogOut,
  ChevronRight,
  Newspaper,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { toast as sonnerToast } from "sonner";
import { NEWS_CHANGED_EVENT, withAdminToken } from "@/lib/news";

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
    name: "News",
    href: "/admin/news",
    icon: Newspaper,
    description: "Approve posts & announcements",
    badgeKey: "news",
  },
  {
    name: "Counters",
    href: "/admin/counters",
    icon: BarChart3,
    description: "Homepage numbers",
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
  const [badges, setBadges] = useState({});

  // Pending social posts waiting for approval: refresh every minute and after admin actions.
  useEffect(() => {
    let alive = true;
    const loadCount = async () => {
      try {
        const res = await withAdminToken().get("/admin/news/pending-count");
        if (alive) setBadges((b) => ({ ...b, news: res?.data?.count || 0 }));
      } catch {
        /* badge is optional */
      }
    };
    loadCount();
    const timer = setInterval(loadCount, 60000);
    window.addEventListener(NEWS_CHANGED_EVENT, loadCount);
    return () => {
      alive = false;
      clearInterval(timer);
      window.removeEventListener(NEWS_CHANGED_EVENT, loadCount);
    };
  }, []);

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

              {item.badgeKey && badges[item.badgeKey] > 0 ? (
                <span
                  className="admin-sidebar-badge"
                  title={`${badges[item.badgeKey]} waiting for approval`}
                  style={{
                    background: "#ddba3a",
                    color: "#121235",
                    borderRadius: 999,
                    padding: "2px 9px",
                    fontSize: 12,
                    fontWeight: 800,
                    marginLeft: "auto",
                  }}
                >
                  {badges[item.badgeKey]}
                </span>
              ) : (
                <ChevronRight className="admin-sidebar-arrow h-4 w-4" />
              )}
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