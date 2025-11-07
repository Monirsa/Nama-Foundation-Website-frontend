"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  RefreshCcw,
  AlertTriangle,
  ArrowUpDown,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable, createSelectionColumn } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";

// API endpoint for contact requests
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

      // Ensure authentication token is set
      const token = authService.getStoredToken();
      if (!token) {
        throw new Error("Authentication required. Please log in.");
      }
      apiClient.setToken(token);

      const qs = buildQueryString();
      const url = qs ? `${API_URL}?${qs}` : API_URL;

      const response = await apiClient.get(url);

      // Handle the new response structure: { success: true, data: { data: [...], total, ... } }
      if (response?.success && response?.data) {
        const responseData = response.data;
        setItems(Array.isArray(responseData.data) ? responseData.data : []);
        setCount(Number.isFinite(responseData.total) ? responseData.total : 0);
      } else if (Array.isArray(response)) {
        // Fallback for array response
        setItems(response);
        setCount(response.length);
      } else {
        setItems([]);
        setCount(0);
      }
    } catch (err) {
      setItems([]);
      setCount(0);
      const errorMessage = err?.message || "Network error";
      setLastError(errorMessage);

      // Handle authentication errors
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

  // Initialize authentication token on mount
  useEffect(() => {
    const token = authService.getStoredToken();
    if (token) {
      apiClient.setToken(token);
    }
  }, []);

  useEffect(() => {
    // Ensure token is set before fetching
    const token = authService.getStoredToken();
    if (token) {
      apiClient.setToken(token);
    }
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, statusFilter, ordering]);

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
            href={`mailto:${row.original?.email}`}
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
          const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
          return diffDays;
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
        id: "actions",
        header: "",
        cell: ({ row }) => {
          const id = row.original?.id;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Link
                    href={`/admin/contactus/${row.original.id}`}
                    className="flex items-center"
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    View details
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ];
  }, []);

  const onReset = () => {
    setSearchQuery("");
    setStatusFilter("ALL");
    setOrdering("-created_at");
  };

  const toolbar = (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex w-full gap-2 md:max-w-xl">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, email, subject, message"
            className="pl-8"
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-72 p-3">
            <div className="space-y-3">
              <div>
                <div className="text-xs mb-1 opacity-70">Status</div>
                <Select
                  value={statusFilter}
                  onValueChange={(v) => setStatusFilter(v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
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
              </div>

              <div>
                <div className="text-xs mb-1 opacity-70">Ordering</div>
                <Select value={ordering} onValueChange={(v) => setOrdering(v)}>
                  <SelectTrigger>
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
              </div>

              <div className="flex gap-2 pt-1">
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full gap-2"
                  onClick={onReset}
                >
                  <RefreshCcw className="h-4 w-4" />
                  Reset
                </Button>
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={() => fetchItems()}
          variant="outline"
          disabled={loading}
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
  );

  const errorBlock = lastError && !loading && (
    <div className="flex items-start gap-2 rounded-md border p-3 text-sm">
      <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
      <div>
        <div className="font-medium">Failed to load</div>
        <div className="opacity-80 break-all">{String(lastError)}</div>
        <div className="mt-2">
          <code className="rounded bg-muted px-2 py-1 text-xs">
            URL: {API_URL}
          </code>
        </div>
      </div>
    </div>
  );

  return (
    <main className="p-4 md:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Contact / Support Requests
          </h1>
          <p className="text-sm text-muted-foreground">
            Review and manage messages submitted by users.
          </p>
        </div>
      </div>

      {errorBlock}

      <section className="rounded-2xl border bg-card">
        <div className="p-3 md:p-4">
          <DataTable
            data={items}
            columns={useMemo(() => {
              // memo inside to pick up StatusBadge etc. without re-render storms
              return [
                createSelectionColumn(),
                {
                  id: "name",
                  header: "Name",
                  accessorFn: (row) => row?.name ?? "",
                  cell: ({ row }) => (
                    <div className="font-medium">
                      {row.original?.name ?? "-"}
                    </div>
                  ),
                },
                {
                  id: "email",
                  header: "Email",
                  accessorFn: (row) => row?.email ?? "",
                  cell: ({ row }) => (
                    <a
                      className="underline-offset-4 hover:underline"
                      href={`mailto:${row.original?.email}`}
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
                    <div
                      className="truncate max-w-[260px]"
                      title={row.original?.subject}
                    >
                      {row.original?.subject ?? "-"}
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
                    return (
                      <span title={iso}>{d ? d.toLocaleString() : "-"}</span>
                    );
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
                    const diffDays = Math.floor(
                      diffTime / (1000 * 60 * 60 * 24)
                    );
                    return diffDays;
                  },
                  cell: ({ row }) => {
                    const iso = row.original?.created_at;
                    if (!iso) return "-";
                    const created = new Date(iso);
                    const now = new Date();
                    const diffTime = Math.abs(now - created);
                    const diffDays = Math.floor(
                      diffTime / (1000 * 60 * 60 * 24)
                    );
                    return <span>{diffDays}</span>;
                  },
                },
                {
                  id: "actions",
                  header: "",
                  cell: ({ row }) => {
                    const id = row.original?.id;
                    return (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            title="Actions"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/contactus/${id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View details
                            </Link>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    );
                  },
                },
              ];
            }, [])}
            loading={loading || actionLoading}
            toolbar={
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                {toolbar}
              </div>
            }
            getRowId={(row) => String(row.id)}
            emptyState={{
              title: "No support requests",
              description: "Try adjusting filters or check back later.",
            }}
          />
        </div>
      </section>
    </main>
  );
}
