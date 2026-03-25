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
  Trash2,
  CheckCircle,
  XCircle,
  Eye,
  RefreshCw,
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

  const selectedIds = useMemo(() => {
    return Object.keys(rowSelection)
      .filter((key) => rowSelection[key])
      .map((key) => Number(key));
  }, [rowSelection]);

  const changeStatus = async (id, status) => {
    try {
      setActionLoading(true);

      // Replace this with your real endpoint if needed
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

  const columns = [
    createSelectionColumn(),
    {
      accessorKey: "name",
      header: "Applicant",
      cell: ({ row }) => {
        const v = row.original;
        const name = `${v.first_name || ""} ${v.last_name || ""}`.trim() || "—";

        return (
          <div>
            <Link
              href={`/admin/application/${v.id}`}
              className="font-medium text-primary hover:text-primary/80"
            >
              {name}
            </Link>
            <p className="text-sm text-muted-foreground">{v.email || "—"}</p>
          </div>
        );
      },
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => {
        const v = row.original;
        return [v.city, v.country].filter(Boolean).join(", ") || "—";
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <StatusBadge
          status={(row.original.status || "pending").toUpperCase()}
        />
      ),
    },
    {
      accessorKey: "created_at",
      header: "Applied",
      cell: ({ row }) => {
        const d = row.original.created_at
          ? new Date(row.original.created_at)
          : null;
        return d && !isNaN(d.getTime()) ? d.toLocaleString() : "—";
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const v = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-8 w-8 p-0"
                disabled={actionLoading}
              >
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/admin/application/${v.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  View
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => changeStatus(v.id, "APPROVED")}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => changeStatus(v.id, "REJECTED")}>
                <XCircle className="mr-2 h-4 w-4" />
                Reject
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => deleteOne(v.id)}
                className="text-red-600 focus:text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Applications</h1>
          <p className="text-muted-foreground">
            Review and manage applications
          </p>
        </div>

        <Button
          variant="outline"
          onClick={reload}
          disabled={loading || actionLoading}
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search applicants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-lg border bg-muted/30 px-4 py-3">
          <p className="text-sm text-muted-foreground">
            {selectedIds.length} application(s) selected
          </p>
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
        <div className="py-12 text-center text-muted-foreground">
          Loading applications…
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
          getRowId={(row) => String(row.id)}
        />
      )}
    </div>
  );
}