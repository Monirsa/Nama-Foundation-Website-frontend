"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";

import {
  Search,
  Filter,
  Eye,
  RefreshCcw,
  AlertTriangle,
  ArrowUpDown,
  Trash2,
  Mail,
  Inbox,
  MessageSquare,
  CheckCircle2,
  Clock,
  Calendar,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { DataTable, createSelectionColumn } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";

const API_URL = "/admin/contact-requests";

const STATUS_OPTIONS = ["ALL", "new", "replied"];

const ORDERING_OPTIONS = [
  { label: "Newest first", value: "-created_at" },
  { label: "Oldest first", value: "created_at" },
  { label: "Name A→Z", value: "name" },
  { label: "Name Z→A", value: "-name" },
  { label: "Status A→Z", value: "status" },
  { label: "Status Z→A", value: "-status" },
];

export default function ContactUsIndexPage() {
  const { toast } = useToast();

  const [items, setItems] = useState([]);
  const [count, setCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [ordering, setOrdering] = useState("-created_at");
  const [lastError, setLastError] = useState("");

  const [rowSelection, setRowSelection] = useState({});

  const buildQueryString = () => {
    const params = new URLSearchParams();

    if (searchQuery?.trim()) {
      params.set("search", searchQuery.trim());
    }

    if (statusFilter !== "ALL") {
      params.set("status", statusFilter);
    }

    if (ordering) {
      params.set("ordering", ordering);
    }

    return params.toString();
  };

  const fetchItems = async () => {
    try {
      setLoading(true);
      setLastError("");

      const token = authService.getStoredToken();

      if (!token) {
        throw new Error("Authentication required. Please log in.");
      }

      apiClient.setToken(token);

      const qs = buildQueryString();
      const url = qs ? `${API_URL}?${qs}` : API_URL;

      const response = await apiClient.get(url);

      if (response?.success && response?.data) {
        const responseData = response.data;

        setItems(Array.isArray(responseData.data) ? responseData.data : []);
        setCount(Number.isFinite(responseData.total) ? responseData.total : 0);
      } else if (Array.isArray(response)) {
        setItems(response);
        setCount(response.length);
      } else {
        setItems([]);
        setCount(0);
      }

      setRowSelection({});
    } catch (err) {
      setItems([]);
      setCount(0);

      const errorMessage = err?.message || "Network error";
      setLastError(errorMessage);

      if (
        errorMessage.includes("Authentication") ||
        err?.response?.status === 401
      ) {
        toast({
          title: "Authentication required",
          description: "Please log in to access this page.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Failed to load",
          description: "Could not fetch contact requests.",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = authService.getStoredToken();

    if (token) {
      apiClient.setToken(token);
    }
  }, []);

  useEffect(() => {
    const token = authService.getStoredToken();

    if (token) {
      apiClient.setToken(token);
    }

    fetchItems();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, statusFilter, ordering]);

  const selectedIds = useMemo(() => {
    return Object.keys(rowSelection).filter((key) => rowSelection[key]);
  }, [rowSelection]);

  const stats = useMemo(() => {
    const newMessages = items.filter(
      (item) => (item.status || "new").toLowerCase() === "new"
    ).length;

    const replied = items.filter(
      (item) => (item.status || "").toLowerCase() === "replied"
    ).length;

    const today = new Date().toDateString();

    const todayMessages = items.filter((item) => {
      if (!item.created_at) return false;
      const created = new Date(item.created_at);
      return !isNaN(created.getTime()) && created.toDateString() === today;
    }).length;

    return {
      total: count || items.length,
      newMessages,
      replied,
      todayMessages,
    };
  }, [items, count]);

  const handleDeleteOne = async (id) => {
    if (!id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      const token = authService.getStoredToken();

      if (token) {
        apiClient.setToken(token);
      }

      await apiClient.delete(`${API_URL}/${id}`);

      toast({
        title: "Deleted",
        description: "The contact request has been deleted.",
      });

      await fetchItems();
    } catch (err) {
      toast({
        title: "Delete failed",
        description: err?.message || "Could not delete this message.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteSelected = async () => {
    if (!selectedIds.length) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedIds.length} selected message(s)?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      const token = authService.getStoredToken();

      if (token) {
        apiClient.setToken(token);
      }

      await Promise.all(
        selectedIds.map((id) => apiClient.delete(`${API_URL}/${id}`))
      );

      toast({
        title: "Deleted",
        description: `${selectedIds.length} message(s) deleted successfully.`,
      });

      await fetchItems();
    } catch (err) {
      toast({
        title: "Bulk delete failed",
        description: err?.message || "Could not delete selected messages.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const onReset = () => {
    setSearchQuery("");
    setStatusFilter("ALL");
    setOrdering("-created_at");
  };

  const formatDateTime = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    return !isNaN(date.getTime())
      ? date.toLocaleString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })
      : "—";
  };

  const getDaysSince = (value) => {
    if (!value) return "—";

    const created = new Date(value);

    if (isNaN(created.getTime())) return "—";

    const now = new Date();
    const diffTime = Math.abs(now - created);

    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const columns = useMemo(() => {
    return [
      createSelectionColumn(),
      {
        id: "name",
        header: "Name",
        accessorFn: (row) => row?.name ?? "",
        cell: ({ row }) => (
          <div className="admin-contact-user-cell">
            <div className="admin-contact-avatar">
              {(row.original?.name || "U").charAt(0).toUpperCase()}
            </div>

            <div>
              <Link
                href={`/admin/contactus/${row.original?.id}`}
                className="admin-event-title-link"
              >
                {row.original?.name ?? "—"}
              </Link>

              <p className="admin-event-description">
                {row.original?.email ?? "—"}
              </p>
            </div>
          </div>
        ),
      },
      {
        id: "subject",
        header: "Subject",
        accessorFn: (row) => row?.subject ?? "",
        cell: ({ row }) => (
          <div
            className="admin-contact-subject"
            title={row.original?.subject || ""}
          >
            {row.original?.subject ?? "—"}
          </div>
        ),
      },
      {
        id: "message",
        header: "Message",
        accessorFn: (row) => row?.message ?? "",
        cell: ({ row }) => (
          <div
            className="admin-contact-message"
            title={row.original?.message || ""}
          >
            {row.original?.message ?? "—"}
          </div>
        ),
      },
      {
        id: "created_at",
        header: "Submitted",
        accessorFn: (row) => row?.created_at ?? "",
        cell: ({ row }) => (
          <div className="admin-date-cell">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{formatDateTime(row.original?.created_at)}</span>
          </div>
        ),
      },
      {
        id: "status",
        header: "Status",
        accessorFn: (row) => row?.status ?? "",
        cell: ({ row }) => (
          <StatusBadge status={row.original?.status || "new"} />
        ),
      },
      {
        id: "days",
        header: "Days Since",
        accessorFn: (row) => getDaysSince(row?.created_at),
        cell: ({ row }) => (
          <div className="admin-date-cell">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{getDaysSince(row.original?.created_at)}</span>
          </div>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const id = row.original?.id;

          return (
            <div className="admin-action-group">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="admin-action-btn view"
                disabled={actionLoading}
                title="View details"
              >
                <Link href={`/admin/contactus/${id}`}>
                  <Eye className="h-4 w-4 text-primary" />
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="admin-action-btn delete"
                disabled={actionLoading}
                onClick={() => handleDeleteOne(id)}
                title="Delete"
              >
                <Trash2 className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          );
        },
      },
    ];
  }, [actionLoading]);

  return (
    <div className="admin-events-page">
      <section className="admin-page-hero">
        <div className="admin-page-hero-content">
          <div>
            <div className="admin-eyebrow">
              <Mail className="h-4 w-4" />
              Contact Requests
            </div>

            <h1 className="admin-page-title">Manage Messages</h1>

            <p className="admin-page-subtitle">
              Review, organize, and manage support messages submitted by users
              through the website.
            </p>
          </div>

          <div className="admin-hero-actions">
            <Button
              variant="secondary"
              onClick={fetchItems}
              disabled={loading || actionLoading}
              className="admin-hero-secondary-button"
            >
              <RefreshCcw
                className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                setOrdering((prev) =>
                  prev === "-created_at" ? "created_at" : "-created_at"
                )
              }
              className="admin-hero-secondary-button"
            >
              <ArrowUpDown className="mr-2 h-4 w-4" />
              Date
            </Button>
          </div>
        </div>
      </section>

      <section className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon">
              <Inbox className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.total}</div>
          <div className="admin-stat-label">Total Messages</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon gold">
              <MessageSquare className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.newMessages}</div>
          <div className="admin-stat-label">New Messages</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon green">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.replied}</div>
          <div className="admin-stat-label">Replied</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon orange">
              <Calendar className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.todayMessages}</div>
          <div className="admin-stat-label">Today</div>
        </div>
      </section>

      {lastError && !loading && (
        <div className="admin-error-card">
          <AlertTriangle className="h-5 w-5" />

          <div>
            <strong>Failed to load</strong>
            <p>{String(lastError)}</p>
            <code>URL: {API_URL}</code>
          </div>
        </div>
      )}

      <section className="admin-toolbar-card">
        <div className="admin-toolbar admin-toolbar-contact">
          <div className="admin-search">
            <Search className="h-4 w-4" />

            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, subject, or message..."
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="admin-filter-trigger w-full md:w-44">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>

            <SelectContent>
              {STATUS_OPTIONS.map((status) => (
                <SelectItem key={status} value={status}>
                  {status === "ALL"
                    ? "All Statuses"
                    : status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={ordering} onValueChange={setOrdering}>
            <SelectTrigger className="admin-filter-trigger w-full md:w-52">
              <ArrowUpDown className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Order by" />
            </SelectTrigger>

            <SelectContent>
              {ORDERING_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" onClick={onReset} className="admin-reset-btn">
            <Filter className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>
      </section>

      {selectedIds.length > 0 && (
        <div className="admin-selected-bar">
          <span>{selectedIds.length} message(s) selected</span>

          <Button
            variant="destructive"
            onClick={handleDeleteSelected}
            disabled={actionLoading}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Selected
          </Button>
        </div>
      )}

      {loading ? (
        <div className="admin-loading-state">Loading contact requests...</div>
      ) : items.length === 0 ? (
        <div className="admin-empty-state">
          <div className="admin-empty-icon">
            <Mail className="h-8 w-8" />
          </div>

          <h3>No contact requests found</h3>

          <p>
            {searchQuery || statusFilter !== "ALL"
              ? "Try adjusting your search or filter."
              : "No support messages have been submitted yet."}
          </p>
        </div>
      ) : (
        <div className="admin-table-card">
          <DataTable
            data={items}
            columns={columns}
            loading={loading || actionLoading}
            getRowId={(row) => String(row.id)}
            rowSelection={rowSelection}
            onRowSelectionChange={setRowSelection}
            emptyState={{
              title: "No support requests",
              description: "Try adjusting filters or check back later.",
            }}
          />
        </div>
      )}
    </div>
  );
}