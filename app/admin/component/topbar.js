"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  LogOut,
  Search,
  Sparkles,
  Calendar,
  BookOpen,
  Users,
  Mail,
  Inbox,
  FileText,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { toast as sonnerToast } from "sonner";
import { apiClient } from "@/lib/api-client";

const searchablePages = [
  {
    name: "Events",
    description: "Manage events",
    href: "/admin/events",
    icon: Calendar,
  },
  {
    name: "Journals",
    description: "Manage journals and articles",
    href: "/admin/journal",
    icon: BookOpen,
  },
  {
    name: "Application",
    description: "View submitted applications",
    href: "/admin/application",
    icon: Users,
  },
  {
    name: "Contact Requests",
    description: "View user messages",
    href: "/admin/contactus",
    icon: Mail,
  },
];

export default function Topbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [notificationLoading, setNotificationLoading] = useState(false);

  const results = searchablePages.filter((page) => {
    const text = `${page.name} ${page.description}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });

  const unreadCount = notifications.length;

  const loadNotifications = async () => {
    try {
      setNotificationLoading(true);

      const [contactsResponse, applicationsResponse] = await Promise.allSettled([
        apiClient.get("/admin/contactus"),
        apiClient.get("/admin/applications"),
      ]);

      const newNotifications = [];

      if (contactsResponse.status === "fulfilled") {
        const contactPayload = contactsResponse.value?.data?.data;

        const contacts = Array.isArray(contactPayload?.data)
          ? contactPayload.data
          : Array.isArray(contactPayload)
          ? contactPayload
          : [];

        const latestContacts = contacts.slice(0, 3);

        latestContacts.forEach((contact) => {
          newNotifications.push({
            id: `contact-${contact.id}`,
            type: "contact",
            title: "New contact request",
            message:
              contact.subject ||
              contact.message ||
              `${contact.name || "Someone"} sent a message`,
            href: "/admin/contactus",
            icon: Mail,
          });
        });
      }

      if (applicationsResponse.status === "fulfilled") {
        const applicationPayload = applicationsResponse.value?.data?.data;

        const applications = Array.isArray(applicationPayload?.data)
          ? applicationPayload.data
          : Array.isArray(applicationPayload)
          ? applicationPayload
          : [];

        const latestApplications = applications.slice(0, 3);

        latestApplications.forEach((application) => {
          newNotifications.push({
            id: `application-${application.id}`,
            type: "application",
            title: "New application",
            message:
              application.name ||
              application.full_name ||
              application.email ||
              "A new application was submitted",
            href: "/admin/application",
            icon: FileText,
          });
        });
      }

      setNotifications(newNotifications.slice(0, 6));
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      setNotificationLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();

    const interval = setInterval(() => {
      loadNotifications();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    sonnerToast.success("Logged out successfully", {
      description: "You have been logged out of the admin panel.",
    });

    logout();
  };

  const handleGoToPage = (href) => {
    setQuery("");
    setIsSearchOpen(false);
    router.push(href);
  };

  const handleNotificationClick = (href) => {
    router.push(href);
  };

  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <div>
          <p className="admin-topbar-eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            Welcome back
          </p>

          <h2>Admin Dashboard</h2>
        </div>
      </div>

      <div className="admin-topbar-right">
        <div className="admin-topbar-search-wrap">
          <div className="admin-topbar-search">
            <Search className="h-4 w-4" />

            <input
              type="text"
              value={query}
              placeholder="Search dashboard..."
              className="admin-topbar-search-input"
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && results[0]) {
                  handleGoToPage(results[0].href);
                }

                if (e.key === "Escape") {
                  setIsSearchOpen(false);
                }
              }}
            />
          </div>

          {isSearchOpen && query.trim() && (
            <div className="admin-search-dropdown">
              {results.length > 0 ? (
                results.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.href}
                      type="button"
                      className="admin-search-result"
                      onMouseDown={() => handleGoToPage(item.href)}
                    >
                      <span className="admin-search-result-icon">
                        <Icon className="h-4 w-4" />
                      </span>

                      <span>
                        <strong>{item.name}</strong>
                        <small>{item.description}</small>
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="admin-search-empty">No page found</div>
              )}
            </div>
          )}
        </div>

        <DropdownMenu onOpenChange={(open) => open && loadNotifications()}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="admin-topbar-icon-btn admin-notification-btn"
            >
              <Bell className="h-4 w-4" />

              {unreadCount > 0 && (
                <span className="admin-notification-count">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="admin-notification-dropdown" align="end">
            <div className="admin-notification-header">
              <div>
                <DropdownMenuLabel className="p-0">
                  Notifications
                </DropdownMenuLabel>
                <p>Contact requests and applications</p>
              </div>

              <button
                type="button"
                onClick={loadNotifications}
                className="admin-notification-refresh"
              >
                Refresh
              </button>
            </div>

            <DropdownMenuSeparator />

            <div className="admin-notification-list">
              {notificationLoading ? (
                <div className="admin-notification-empty">
                  Loading notifications...
                </div>
              ) : notifications.length > 0 ? (
                notifications.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="admin-notification-item"
                      onClick={() => handleNotificationClick(item.href)}
                    >
                      <span
                        className={`admin-notification-icon ${item.type}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <span>
                        <strong>{item.title}</strong>
                        <p>{item.message}</p>
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="admin-notification-empty">
                  <Inbox className="h-6 w-6" />
                  <strong>No new notifications</strong>
                  <p>You are all caught up for now.</p>
                </div>
              )}
            </div>

            {notifications.length > 0 && (
              <>
                <DropdownMenuSeparator />

                <div className="admin-notification-actions">
                  <button
                    type="button"
                    onClick={() => router.push("/admin/contactus")}
                  >
                    View contacts
                  </button>

                  <button
                    type="button"
                    onClick={() => router.push("/admin/application")}
                  >
                    View applications
                  </button>
                </div>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="admin-profile-trigger">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="admin-profile-fallback">
                  {(user?.name || "Admin User").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="admin-profile-text">
                <strong>{user?.name || "Admin User"}</strong>
                <span>Administrator</span>
              </div>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-60" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-semibold leading-none">
                  {user?.name || "Admin User"}
                </p>

                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email || "admin@foundation.com"}
                </p>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}