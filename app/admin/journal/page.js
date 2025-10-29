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
import { Filter, Search, Download, Plus, Loader2, Trash2 } from "lucide-react";

const STATUS_FILTERS = [
  { value: "ALL", label: "All statuses" },
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

const PLACEHOLDER_COVER = "/img/image.png";

// Removed normalizeTags function as tags field is no longer needed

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

export default function AdminJournalisPage() {
  const { toast } = useToast();
  const router = useRouter();

  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [rowSelection, setRowSelection] = useState({});
  const [pagination, setPagination] = useState(null);

  const reload = async () => {
    setLoading(true);
    try {
      const payload = await apiClient.get("/admin/journals");
      const list = Array.isArray(payload?.data?.data)
        ? payload.data.data
        : Array.isArray(payload?.results)
        ? payload.results
        : Array.isArray(payload)
        ? payload
        : [];

      const normalized = list.map((item, index) => {
        const statusValue = item.status
          ? String(item.status).toLowerCase()
          : "draft";
        return {
          id: item.id ?? index + 1,
          title: item.title ?? "Untitled journal",
          description: item.description ?? "",
          publication_date: item.publication_date ?? null,
          category: item.category ?? "general",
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
          published_at: item.published_at,
        };
      });

      setJournals(normalized);

      // Store pagination info if available
      if (payload?.data) {
        setPagination({
          current_page: payload.data.current_page,
          last_page: payload.data.last_page,
          total: payload.data.total,
          per_page: payload.data.per_page,
        });
      }
    } catch (error) {
      console.error("Failed to load journals", error);
      toast({
        title: "Failed to load journals",
        description: error?.message ?? "An unexpected error occurred.",
        variant: "destructive",
      });
      setJournals([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  };

  // Initialize token when component mounts
  useEffect(() => {
    const token = authService.getStoredToken();
    if (token) {
      console.log("Token found in journal page:", token);
      apiClient.setToken(token);
      reload();
    } else {
      console.log("No token found, redirecting to login");
      router.push("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const filteredJournals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return journals.filter((journal) => {
      const matchesStatus =
        statusFilter === "ALL" || journal.status === statusFilter;
      if (!query) return matchesStatus;
      const blob =
        `${journal.title} ${journal.description} ${journal.content} ${journal.excerpt}`.toLowerCase();
      return matchesStatus && blob.includes(query);
    });
  }, [journals, searchQuery, statusFilter]);

  const changeStatus = useCallback(
    async (journal, nextStatus) => {
      if (!journal?.id) {
        toast({
          title: "Missing journal id",
          description: "Unable to update status for this entry.",
          variant: "destructive",
        });
        return;
      }

      // Validate status value - only allow 'draft' or 'published'
      if (!["draft", "published"].includes(nextStatus)) {
        toast({
          title: "Invalid status",
          description: "Status must be either 'draft' or 'published'.",
          variant: "destructive",
        });
        return;
      }

      setUpdatingId(journal.id);
      try {
        const payload = await apiClient.patch(`/admin/journals/${journal.id}`, {
          status: nextStatus,
        });

        const finalStatus = payload?.status
          ? String(payload.status).toLowerCase()
          : String(nextStatus).toLowerCase();

        setJournals((prev) =>
          prev.map((item) =>
            item.id === journal.id ? { ...item, status: finalStatus } : item
          )
        );

        toast({
          title: "Status updated",
          description: `Journal is now ${
            finalStatus === "published" ? "published" : "in draft"
          }.`,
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
    [toast]
  );

  const deleteJournal = useCallback(
    async (journal) => {
      if (!journal?.id) {
        toast({
          title: "Missing journal id",
          description: "Unable to delete this entry.",
          variant: "destructive",
        });
        return;
      }

      // Confirm deletion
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
          title: "Journal deleted",
          description: "The journal has been deleted successfully.",
        });
      } catch (error) {
        console.error("Failed to delete journal", error);
        toast({
          title: "Failed to delete journal",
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
        header: "Journal",
        cell: ({ row }) => {
          const journal = row.original;
          return (
            <div className="flex gap-4 py-2">
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 border-slate-200 shadow-sm">
                <Image
                  src={journal.cover_image || PLACEHOLDER_COVER}
                  alt={journal.title || "Journal cover"}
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
        cell: ({ row }) => formatDate(row.original.publication_date),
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
          const pdfPath = journal.journal_pdf_url || journal.journal_pdf;
          const disabledDownload = !pdfPath || pdfPath === "/";
          const isPublished = journal.status === "published";
          const nextStatus = isPublished ? "draft" : "published";
          const isUpdating = updatingId === journal.id;
          const isDeleting = deletingId === journal.id;

          return (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={isPublished ? "outline" : "default"}
                size="sm"
                onClick={() => changeStatus(journal, nextStatus)}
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
        {/* Header Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Research Journals
              </h1>
              <p className="text-slate-600 text-lg">
                Manage published and in-progress journal entries for the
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
                  <Plus className="mr-2 h-4 w-4" /> New Journal
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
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
          </div>
        </div>

        {/* Table Section */}
        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-slate-600 text-lg font-medium">
                Loading journals...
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
