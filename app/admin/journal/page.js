"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { DataTable, createSelectionColumn } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  Filter,
  Search,
  Download,
  Plus,
  Loader2,
  Trash2,
  Pencil,
} from "lucide-react";

const STATUS_FILTERS = [
  { value: "ALL", label: "All statuses" },
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

const TYPE_FILTERS = [
  { value: "ALL", label: "All types" },
  { value: "nama_insight", label: "NAMA Insight" },
  { value: "impact_report", label: "Impact Report" },
];

const PLACEHOLDER_COVER = "/img/image.png";

const resolveAssetPath = (assetPath, fallback = PLACEHOLDER_COVER) => {
  if (!assetPath) return fallback;
  if (assetPath.startsWith("@/")) {
    const normalized = assetPath.slice(2).replace(/^[\/]+/, "");
    return "/" + normalized;
  }
  return assetPath.replace(/\\/g, "/");
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const formatResourceType = (type) => {
  if (type === "impact_report") return "Impact Report";
  return "NAMA Insight";
};

export default function AdminJournalisPage() {
  const { toast } = useToast();
  const router = useRouter();

  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [rowSelection, setRowSelection] = useState({});
  const [pagination, setPagination] = useState(null);

  const reload = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(`/admin/journals?ts=${Date.now()}`);

      let list = [];
      let paginationData = null;

      if (response?.success && response?.data) {
        const responseData = response.data;
        list = Array.isArray(responseData.data) ? responseData.data : [];
        paginationData = {
          current_page: responseData.current_page ?? 1,
          last_page: responseData.last_page ?? 1,
          total: responseData.total ?? list.length,
          per_page: responseData.per_page ?? 15,
        };
      } else if (Array.isArray(response?.data?.data)) {
        list = response.data.data;
        paginationData = {
          current_page: response.data.current_page ?? 1,
          last_page: response.data.last_page ?? 1,
          total: response.data.total ?? list.length,
          per_page: response.data.per_page ?? 15,
        };
      } else if (Array.isArray(response)) {
        list = response;
      }

      const normalized = list.map((item, index) => {
        const statusValueRaw =
          typeof item.status === "string" ? item.status.trim() : "";
        const statusValue = (statusValueRaw || "draft").toLowerCase();

        return {
          id: item.id ?? index + 1,
          title: item.title ?? "Untitled journal",
          description: item.description ?? "",
          publication_date: item.publication_date ?? null,
          published_at: item.published_at ?? null,
          category: item.category ?? "general",
          resource_type: (item.resource_type || "nama_insight")
            .toString()
            .toLowerCase()
            .trim(),
          content: item.content ?? "",
          excerpt: item.excerpt ?? "",
          status: statusValue,
          cover_image:
            item.cover_image_url || resolveAssetPath(item.cover_image),
          journal_pdf:
            item.journal_pdf_url || resolveAssetPath(item.journal_pdf, ""),
          journal_pdf_url: item.journal_pdf_url ?? "",
          cover_image_url: item.cover_image_url ?? "",
          created_at: item.created_at,
          updated_at: item.updated_at,
        };
      });

      setJournals(normalized);
      setPagination(paginationData);
    } catch (error) {
      console.error("Failed to load journals", error);
      toast({
        title: "Failed to load resources",
        description: error?.message ?? "An unexpected error occurred.",
        variant: "destructive",
      });
      setJournals([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = authService.getStoredToken();
    if (token) {
      apiClient.setToken(token);
      reload();
    } else {
      router.push("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const filteredJournals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return journals.filter((journal) => {
      const statusKey = (journal.status || "").trim().toLowerCase();
      const typeKey = (journal.resource_type || "").trim().toLowerCase();

      const matchesStatus =
        statusFilter === "ALL" || statusKey === statusFilter;

      const matchesType = typeFilter === "ALL" || typeKey === typeFilter;

      if (!query) return matchesStatus && matchesType;

      const blob =
        `${journal.title} ${journal.description} ${journal.content} ${journal.excerpt} ${journal.category}`.toLowerCase();

      return matchesStatus && matchesType && blob.includes(query);
    });
  }, [journals, searchQuery, statusFilter, typeFilter]);

  const changeStatus = useCallback(
    async (journal) => {
      if (!journal?.id) {
        toast({
          title: "Missing resource id",
          description: "Unable to update status for this entry.",
          variant: "destructive",
        });
        return;
      }

      const token = authService.getStoredToken();
      if (!token) {
        toast({
          title: "Authentication required",
          description: "Please log in again to update resource status.",
          variant: "destructive",
        });
        router.push("/login");
        return;
      }

      apiClient.setToken(token);

      setUpdatingId(journal.id);
      try {
        await apiClient.patch(`/admin/journals/${journal.id}/status`, {});
        await reload();

        toast({
          title: "Status updated",
          description: "Resource status changed successfully.",
        });
      } catch (error) {
        console.error("Failed to update journal status", error);
        toast({
          title: "Failed to update status",
          description: error?.message ?? "An unexpected error occurred.",
          variant: "destructive",
        });
      } finally {
        setUpdatingId(null);
      }
    },
    [toast, router]
  );

  const deleteJournal = useCallback(
    async (journal) => {
      if (!journal?.id) {
        toast({
          title: "Missing resource id",
          description: "Unable to delete this entry.",
          variant: "destructive",
        });
        return;
      }

      if (
        !confirm(
          `Are you sure you want to delete "${journal.title}"? This action cannot be undone.`
        )
      ) {
        return;
      }

      setDeletingId(journal.id);
      try {
        await apiClient.delete(`/admin/journals/${journal.id}`);

        setJournals((prev) => prev.filter((item) => item.id !== journal.id));

        toast({
          title: "Resource deleted",
          description: "The item has been deleted successfully.",
        });
      } catch (error) {
        console.error("Failed to delete journal", error);
        toast({
          title: "Failed to delete resource",
          description: error?.message ?? "An unexpected error occurred.",
          variant: "destructive",
        });
      } finally {
        setDeletingId(null);
      }
    },
    [toast]
  );

  const columns = useMemo(
    () => [
      createSelectionColumn(),
      {
        accessorKey: "title",
        header: "Resource",
        cell: ({ row }) => {
          const journal = row.original;
          return (
            <div className="flex gap-4 py-2">
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 border-slate-200 shadow-sm">
                <Image
                  src={journal.cover_image || PLACEHOLDER_COVER}
                  alt={journal.title || "Resource cover"}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <h3 className="font-semibold text-slate-900 text-base leading-tight line-clamp-1">
                  {journal.title}
                </h3>
                {journal.description ? (
                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {journal.description}
                  </p>
                ) : null}
                {journal.excerpt ? (
                  <p className="text-xs text-slate-500 line-clamp-1 italic">
                    "{journal.excerpt}"
                  </p>
                ) : null}
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "resource_type",
        header: "Type",
        cell: ({ row }) => {
          const type = row.original.resource_type;

          return (
            <Badge
              variant="secondary"
              className="bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 border-amber-200 hover:from-amber-100 hover:to-yellow-100 px-3 py-1 font-medium"
            >
              {formatResourceType(type)}
            </Badge>
          );
        },
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <Badge
            variant="secondary"
            className="capitalize bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-blue-200 hover:from-blue-100 hover:to-indigo-100 px-3 py-1 font-medium"
          >
            {row.original.category || "—"}
          </Badge>
        ),
      },
      {
        accessorKey: "publication_date",
        header: "Published",
        cell: ({ row }) =>
          formatDate(
            row.original.published_at || row.original.publication_date
          ),
      },
      {
        accessorKey: "created_at",
        header: "Created",
        cell: ({ row }) => formatDate(row.original.created_at),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const journal = row.original;
          const statusKey = (journal.status || "").toLowerCase();
          const pdfPath = journal.journal_pdf_url || journal.journal_pdf;
          const disabledDownload = !pdfPath || pdfPath === "/";
          const isPublished = statusKey === "published";
          const isUpdating = updatingId === journal.id;
          const isDeleting = deletingId === journal.id;

          return (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                asChild
                disabled={isUpdating || isDeleting}
                className="h-9 px-4 border-amber-300 text-amber-700 hover:bg-amber-50 hover:border-amber-400 font-medium transition-all duration-200"
              >
                <Link href={`/admin/journal/${journal.id}`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </Link>
              </Button>

              <Button
                variant={isPublished ? "outline" : "default"}
                size="sm"
                onClick={() => changeStatus(journal)}
                disabled={isUpdating || isDeleting}
                className={`h-9 px-4 font-medium transition-all duration-200 ${
                  isPublished
                    ? "border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400"
                    : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md hover:shadow-lg"
                }`}
              >
                {isUpdating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {isPublished ? "Mark Draft" : "Publish"}
              </Button>

              <Button
                variant="outline"
                size="sm"
                asChild
                disabled={disabledDownload || isDeleting}
                className="h-9 px-4 border-blue-300 text-blue-700 hover:bg-blue-50 hover:border-blue-400 font-medium transition-all duration-200"
              >
                <Link
                  href={pdfPath || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Link>
              </Button>

              <Button
                variant="destructive"
                size="sm"
                onClick={() => deleteJournal(journal)}
                disabled={isUpdating || isDeleting}
                className="h-9 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-md hover:shadow-lg font-medium transition-all duration-200"
              >
                {isDeleting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="mr-2 h-4 w-4" />
                )}
                Delete
              </Button>
            </div>
          );
        },
      },
    ],
    [changeStatus, deleteJournal, updatingId, deletingId]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Resources
              </h1>
              <p className="text-slate-600 text-lg">
                Manage NAMA Insight and Impact Report resources for the
                foundation.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={reload}
                disabled={loading}
                className="h-10 px-4 border-slate-300 hover:bg-slate-50"
              >
                <Loader2
                  className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
              <Button
                asChild
                className="h-10 px-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
              >
                <Link href="/admin/journal/new">
                  <Plus className="mr-2 h-4 w-4" /> New Resource
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search by title, description, content, or excerpt..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="pl-12 h-12 text-base border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-56 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg">
                <Filter className="mr-3 h-5 w-5 text-slate-400" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_FILTERS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-56 h-12 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg">
                <Filter className="mr-3 h-5 w-5 text-slate-400" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                {TYPE_FILTERS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-slate-600 text-lg font-medium">
                Loading resources...
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <DataTable
                columns={columns}
                data={filteredJournals}
                rowSelection={rowSelection}
                onRowSelectionChange={setRowSelection}
                initialSorting={[{ id: "created_at", desc: true }]}
              />
            </div>

            {pagination && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">
                      Showing{" "}
                      {(pagination.current_page - 1) * pagination.per_page + 1}{" "}
                      to{" "}
                      {Math.min(
                        pagination.current_page * pagination.per_page,
                        pagination.total
                      )}{" "}
                      of {pagination.total} entries
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">
                      Page {pagination.current_page} of {pagination.last_page}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}