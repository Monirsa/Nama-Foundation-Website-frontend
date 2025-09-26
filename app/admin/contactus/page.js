"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import {
  Plus,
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

// Make the URL configurable. If you use /api/v1/support/, set the env.
const API_URL = "/api/support/";

const STATUS_OPTIONS = ["ALL", "PENDING", "IN_PROGRESS", "RESOLVED", "CLOSED"];
const EMAIL_STATUS_OPTIONS = [
  "ALL",
  "PENDING",
  "SENT",
  "FAILED",
  "NOT_REQUIRED",
];
const ORDERING_OPTIONS = [
  { label: "Newest first", value: "-timestamp" },
  { label: "Oldest first", value: "timestamp" },
  { label: "Name A→Z", value: "name" },
  { label: "Name Z→A", value: "-name" },
  { label: "Status A→Z", value: "status_of_request" },
  { label: "Status Z→A", value: "-status_of_request" },
];

export default function ContactUsIndexPage() {
  const { toast } = useToast();

  const [items, setItems] = useState([]);
  const [count, setCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [emailStatusFilter, setEmailStatusFilter] = useState("ALL");
  const [ordering, setOrdering] = useState("-timestamp");

  const [lastError, setLastError] = useState("");

  const buildQueryString = () => {
    const params = new URLSearchParams();
    if (searchQuery?.trim()) params.set("search", searchQuery.trim());
    if (statusFilter !== "ALL") params.set("status_of_request", statusFilter);
    if (emailStatusFilter !== "ALL")
      params.set("email_status", emailStatusFilter);
    if (ordering) params.set("ordering", ordering);
    return params.toString();
  };

  const fetchItems = async () => {
    try {
      setLoading(true);
      setLastError("");

      const qs = buildQueryString();
      const url = qs ? `${API_URL}?${qs}` : API_URL;

      // Try JWT first (adjust key if your app uses a different one)
      const jwt =
        typeof window !== "undefined"
          ? localStorage.getItem("accessToken") || localStorage.getItem("token")
          : null;

      const headers = {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(jwt ? { Authorization: `Bearer ${jwt}` } : {}),
      };

      const res = await fetch(url, {
        method: "GET",
        headers,
        // If you use cookie-based admin auth, this allows cookies to be sent.
        credentials: jwt ? "same-origin" : "include",
        cache: "no-store",
      });

      // Some backends reply 304 (ETag) — treat it as “no change”
      if (res.status === 304) {
        setLoading(false);
        return;
      }
      // No content
      if (res.status === 204) {
        setItems([]);
        setCount(0);
        setLoading(false);
        return;
      }

      if (res.status === 401 || res.status === 403) {
        setItems([]);
        setCount(0);
        setLastError(`${res.status} ${res.statusText} — auth required.`);
        toast({
          title: "Unauthorized",
          description:
            "Admin permission required. Sign in or provide a valid token.",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      if (!res.ok) {
        const bodyText = await res.text();
        const msg = bodyText || `${res.status} ${res.statusText}`;
        setItems([]);
        setCount(0);
        setLastError(msg);
        toast({
          title: "Failed to load",
          description: "Could not fetch support requests.",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      const data = await res.json();

      // Accept either paginated shape or an array
      if (Array.isArray(data)) {
        setItems(data);
        setCount(data.length);
      } else {
        setItems(Array.isArray(data?.results) ? data.results : []);
        setCount(Number.isFinite(data?.count) ? data.count : 0);
      }
    } catch (err) {
      setItems([]);
      setCount(0);
      setLastError(err?.message || "Network error");
      toast({
        title: "Failed to load",
        description: "Could not fetch support requests.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, statusFilter, emailStatusFilter, ordering]);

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
        accessorFn: (row) => row?.email_address ?? "",
        cell: ({ row }) => (
          <a
            className="underline-offset-4 hover:underline"
            href={`mailto:${row.original?.email_address}`}
          >
            {row.original?.email_address ?? "-"}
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
        id: "timestamp",
        header: "Submitted",
        accessorFn: (row) => row?.timestamp ?? "",
        cell: ({ row }) => {
          const iso = row.original?.timestamp;
          const d = iso ? new Date(iso) : null;
          return <span title={iso}>{d ? d.toLocaleString() : "-"}</span>;
        },
      },
      {
        id: "status_of_request",
        header: "Request Status",
        accessorFn: (row) => row?.status_of_request ?? "",
        cell: ({ row }) => (
          <StatusBadge status={row.original?.status_of_request || "PENDING"} />
        ),
      },
      {
        id: "email_status",
        header: "Email Status",
        accessorFn: (row) => row?.email_status ?? "",
        cell: ({ row }) => (
          <StatusBadge status={row.original?.email_status || "PENDING"} />
        ),
      },
      {
        id: "days",
        header: "Days Since",
        accessorFn: (row) =>
          Number.isFinite(row?.days_since_submitted)
            ? row.days_since_submitted
            : "",
        cell: ({ row }) => (
          <span>{row.original?.days_since_submitted ?? "-"}</span>
        ),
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
    setEmailStatusFilter("ALL");
    setOrdering("-timestamp");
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
                <div className="text-xs mb-1 opacity-70">Request Status</div>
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
                        {s.replaceAll("_", " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="text-xs mb-1 opacity-70">Email Status</div>
                <Select
                  value={emailStatusFilter}
                  onValueChange={(v) => setEmailStatusFilter(v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    {EMAIL_STATUS_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s.replaceAll("_", " ")}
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
              p === "-timestamp" ? "timestamp" : "-timestamp"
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
                  accessorFn: (row) => row?.email_address ?? "",
                  cell: ({ row }) => (
                    <a
                      className="underline-offset-4 hover:underline"
                      href={`mailto:${row.original?.email_address}`}
                    >
                      {row.original?.email_address ?? "-"}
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
                  id: "timestamp",
                  header: "Submitted",
                  accessorFn: (row) => row?.timestamp ?? "",
                  cell: ({ row }) => {
                    const iso = row.original?.timestamp;
                    const d = iso ? new Date(iso) : null;
                    return (
                      <span title={iso}>{d ? d.toLocaleString() : "-"}</span>
                    );
                  },
                },

                {
                  id: "days",
                  header: "Days Since",
                  accessorFn: (row) =>
                    Number.isFinite(row?.days_since_submitted)
                      ? row.days_since_submitted
                      : "",
                  cell: ({ row }) => (
                    <span>{row.original?.days_since_submitted ?? "-"}</span>
                  ),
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
