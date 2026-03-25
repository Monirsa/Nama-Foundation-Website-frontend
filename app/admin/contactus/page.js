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
    if (searchQuery?.trim()) params.set("search", searchQuery.trim());
    if (statusFilter !== "ALL") params.set("status", statusFilter);
    if (ordering) params.set("ordering", ordering);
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

  const handleDeleteOne = async (id) => {
    if (!id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );
    if (!confirmed) return;

    try {
      setActionLoading(true);

      const token = authService.getStoredToken();
      if (token) apiClient.setToken(token);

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
      if (token) apiClient.setToken(token);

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

  const columns = useMemo(() => {
    return [
      createSelectionColumn(),
      {
        id: "name",
        header: "Name",
        accessorFn: (row) => row?.name ?? "",
        cell: ({ row }) => (
          <div className="font-medium">{row.original?.name ?? "-"}</div>
        ),
      },
      {
        id: "email",
        header: "Email",
        accessorFn: (row) => row?.email ?? "",
        cell: ({ row }) => (
          <a
            className="underline-offset-4 hover:underline"
            href={`mailto:${row.original?.email ?? ""}`}
          >
            {row.original?.email ?? "-"}
          </a>
        ),
      },
      {
        id: "subject",
        header: "Subject",
        accessorFn: (row) => row?.subject ?? "",
        cell: ({ row }) => (
          <div className="truncate max-w-[260px]" title={row.original?.subject}>
            {row.original?.subject ?? "-"}
          </div>
        ),
      },
      {
        id: "message",
        header: "Message",
        accessorFn: (row) => row?.message ?? "",
        cell: ({ row }) => (
          <div className="truncate max-w-[320px]" title={row.original?.message}>
            {row.original?.message ?? "-"}
          </div>
        ),
      },
      {
        id: "created_at",
        header: "Submitted",
        accessorFn: (row) => row?.created_at ?? "",
        cell: ({ row }) => {
          const iso = row.original?.created_at;
          const d = iso ? new Date(iso) : null;
          return <span title={iso}>{d ? d.toLocaleString() : "-"}</span>;
        },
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
        accessorFn: (row) => {
          const iso = row?.created_at;
          if (!iso) return "";
          const created = new Date(iso);
          const now = new Date();
          const diffTime = Math.abs(now - created);
          return Math.floor(diffTime / (1000 * 60 * 60 * 24));
        },
        cell: ({ row }) => {
          const iso = row.original?.created_at;
          if (!iso) return "-";
          const created = new Date(iso);
          const now = new Date();
          const diffTime = Math.abs(now - created);
          const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
          return <span>{diffDays}</span>;
        },
      },
      {
        id: "view",
        header: "",
        cell: ({ row }) => {
          const id = row.original?.id;
          return (
            <div className="flex items-center justify-center">
              <Link href={`/admin/contactus/${id}`}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  title="View details"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          );
        },
      },
      {
        id: "delete",
        header: "",
        cell: ({ row }) => {
          const id = row.original?.id;
          return (
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => handleDeleteOne(id)}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white text-red-500 transition hover:bg-red-50 hover:text-red-600"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          );
        },
      },
    ];
  }, []);

  const errorBlock = lastError && !loading && (
    <div className="flex items-start gap-2 rounded-md border p-3 text-sm">
      <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
      <div>
        <div className="font-medium">Failed to load</div>
        <div className="break-all opacity-80">{String(lastError)}</div>
        <div className="mt-2">
          <code className="rounded bg-muted px-2 py-1 text-xs">
            URL: {API_URL}
          </code>
        </div>
      </div>
    </div>
  );

  return (
    <main className="space-y-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Contact / Support Requests
          </h1>
          <p className="text-sm text-muted-foreground">
            Review and manage messages submitted by users.
          </p>
        </div>

        <div className="text-sm text-muted-foreground">
          Total: <span className="font-medium text-foreground">{count}</span>
        </div>
      </div>

      {errorBlock}

      {/* top controls outside DataTable */}
      <section className="rounded-2xl border bg-card p-3 md:p-4 space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex w-full flex-col gap-2 lg:max-w-3xl lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, subject, message"
                className="pl-8"
              />
            </div>

            <div className="flex gap-2">
              <Select
                value={statusFilter}
                onValueChange={(v) => setStatusFilter(v)}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s === "ALL"
                        ? "All"
                        : s.charAt(0).toUpperCase() + s.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={ordering} onValueChange={(v) => setOrdering(v)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Order by" />
                </SelectTrigger>
                <SelectContent>
                  {ORDERING_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline" onClick={onReset} title="Reset filters">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <Button
                variant="destructive"
                className="gap-2"
                onClick={handleDeleteSelected}
                disabled={actionLoading}
              >
                <Trash2 className="h-4 w-4" />
                Delete Selected ({selectedIds.length})
              </Button>
            )}

            <Button
              onClick={fetchItems}
              variant="outline"
              disabled={loading || actionLoading}
              className="gap-2"
              title="Refresh"
            >
              <RefreshCcw className="h-4 w-4" />
              Refresh
            </Button>

            <Button
              variant="outline"
              className="gap-2"
              onClick={() =>
                setOrdering((p) =>
                  p === "-created_at" ? "created_at" : "-created_at"
                )
              }
              title="Toggle date sort"
            >
              <ArrowUpDown className="h-4 w-4" />
              Date
            </Button>
          </div>
        </div>

        {selectedIds.length > 0 && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {selectedIds.length} message(s) selected
          </div>
        )}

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
      </section>
    </main>
  );
}