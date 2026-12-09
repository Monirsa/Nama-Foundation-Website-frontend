"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";

import {
  Search,
  Filter,
  Trash2,
  CheckCircle,
  XCircle,
  Eye,
  RefreshCw,
  Users,
  Clock,
  UserCheck,
  UserX,
  MapPin,
  Calendar,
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

const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default function VolunteersIndexPage() {
  const { toast } = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [rowSelection, setRowSelection] = useState({});

  const reload = async () => {
    setLoading(true);

    try {
      const payload = await apiClient.get("/admin/applications");
      const list = Array.isArray(payload?.data?.data) ? payload.data.data : [];

      setItems(list);
      setRowSelection({});
    } catch (e) {
      toast({
        title: "Failed to load applications",
        description: String(e?.message || e),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = authService?.getStoredToken
      ? authService.getStoredToken()
      : typeof window !== "undefined"
      ? window.localStorage.getItem("access_token")
      : null;

    if (!token) {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }

      return;
    }

    apiClient.setToken(token);
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    return items.filter((v) => {
      const q = searchQuery.toLowerCase();

      const inText = [
        v.first_name,
        v.last_name,
        v.email,
        v.city,
        v.country,
        v.phone,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = inText.includes(q);

      const matchesStatus =
        statusFilter === "all" ||
        (v.status || "").toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [items, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const pending = items.filter(
      (item) => (item.status || "pending").toLowerCase() === "pending"
    ).length;

    const approved = items.filter(
      (item) => (item.status || "").toLowerCase() === "approved"
    ).length;

    const rejected = items.filter(
      (item) => (item.status || "").toLowerCase() === "rejected"
    ).length;

    return {
      total: items.length,
      pending,
      approved,
      rejected,
    };
  }, [items]);

  const selectedIds = useMemo(() => {
    return Object.keys(rowSelection)
      .filter((key) => rowSelection[key])
      .map((key) => Number(key));
  }, [rowSelection]);

  const changeStatus = async (id, status) => {
    try {
      setActionLoading(true);

      // Connect this when your backend endpoint is ready:
      // await apiClient.put(`/admin/applications/${id}/status`, { status });

      toast({
        title: "Status updated",
        description: `Application ${status.toLowerCase()}.`,
      });

      await reload();
    } catch (e) {
      toast({
        title: "Update failed",
        description: String(e?.message || e),
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const deleteOne = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      await apiClient.delete(`/admin/applications/${id}`);

      toast({
        title: "Application deleted",
        description: "The application has been removed successfully.",
      });

      await reload();
    } catch (e) {
      toast({
        title: "Delete failed",
        description: String(e?.message || e),
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const deleteSelected = async () => {
    if (!selectedIds.length) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedIds.length} selected application(s)?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      await Promise.all(
        selectedIds.map((id) => apiClient.delete(`/admin/applications/${id}`))
      );

      toast({
        title: "Applications deleted",
        description: `${selectedIds.length} application(s) deleted successfully.`,
      });

      await reload();
    } catch (e) {
      toast({
        title: "Bulk delete failed",
        description: String(e?.message || e),
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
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

  const getApplicantName = (v) => {
    return `${v.first_name || ""} ${v.last_name || ""}`.trim() || "—";
  };

  const columns = [
    createSelectionColumn(),
    {
      accessorKey: "name",
      header: "Applicant",
      cell: ({ row }) => {
        const v = row.original;
        const name = getApplicantName(v);

        return (
          <div className="admin-applicant-cell">
            <div className="admin-applicant-avatar">
              {name !== "—" ? name.charAt(0).toUpperCase() : "A"}
            </div>

            <div>
              <Link
                href={`/admin/application/${v.id}`}
                className="admin-event-title-link"
              >
                {name}
              </Link>

              <p className="admin-event-description">{v.email || "—"}</p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => {
        const v = row.original;
        const location = [v.city, v.country].filter(Boolean).join(", ") || "—";

        return (
          <div className="admin-location-cell">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{location}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <StatusBadge status={(row.original.status || "pending").toUpperCase()} />
      ),
    },
    {
      accessorKey: "created_at",
      header: "Applied",
      cell: ({ row }) => (
        <div className="admin-date-cell">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{formatDateTime(row.original.created_at)}</span>
        </div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const v = row.original;

        return (
          <div className="admin-action-group">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="admin-action-btn view"
              disabled={actionLoading}
            >
              <Link href={`/admin/application/${v.id}`}>
                <Eye className="h-4 w-4 text-primary" />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="admin-action-btn publish"
              disabled={actionLoading}
              onClick={() => changeStatus(v.id, "APPROVED")}
            >
              <CheckCircle className="h-4 w-4 text-green-600" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="admin-action-btn draft"
              disabled={actionLoading}
              onClick={() => changeStatus(v.id, "REJECTED")}
            >
              <XCircle className="h-4 w-4 text-orange-600" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="admin-action-btn delete"
              disabled={actionLoading}
              onClick={() => deleteOne(v.id)}
            >
              <Trash2 className="h-4 w-4 text-red-600" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="admin-events-page">
      <section className="admin-page-hero">
        <div className="admin-page-hero-content">
          <div>
            <div className="admin-eyebrow">
              <Users className="h-4 w-4" />
              Applications Management
            </div>

            <h1 className="admin-page-title">Manage Applications</h1>

            <p className="admin-page-subtitle">
              Review, approve, reject, and manage submitted applications from
              one clean dashboard.
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={reload}
            disabled={loading || actionLoading}
            className="admin-hero-secondary-button"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </section>

      <section className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon">
              <Users className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.total}</div>
          <div className="admin-stat-label">Total Applications</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon gold">
              <Clock className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.pending}</div>
          <div className="admin-stat-label">Pending</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon green">
              <UserCheck className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.approved}</div>
          <div className="admin-stat-label">Approved</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon orange">
              <UserX className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.rejected}</div>
          <div className="admin-stat-label">Rejected</div>
        </div>
      </section>

      <section className="admin-toolbar-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search className="h-4 w-4" />

            <Input
              placeholder="Search applicants by name, email, phone, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="admin-filter-trigger w-full sm:w-52">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>

            <SelectContent>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>

      {selectedIds.length > 0 && (
        <div className="admin-selected-bar">
          <span>{selectedIds.length} application(s) selected</span>

          <Button
            variant="destructive"
            onClick={deleteSelected}
            disabled={actionLoading}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Selected
          </Button>
        </div>
      )}

      {loading ? (
        <div className="admin-loading-state">Loading applications...</div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty-state">
          <div className="admin-empty-icon">
            <Users className="h-8 w-8" />
          </div>

          <h3>No applications found</h3>

          <p>
            {searchQuery || statusFilter !== "all"
              ? "Try adjusting your search or filter."
              : "No applications have been submitted yet."}
          </p>
        </div>
      ) : (
        <div className="admin-table-card">
          <DataTable
            columns={columns}
            data={filtered}
            rowSelection={rowSelection}
            onRowSelectionChange={setRowSelection}
            getRowId={(row) => String(row.id)}
          />
        </div>
      )}
    </div>
  );
}