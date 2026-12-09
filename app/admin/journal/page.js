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
  BookOpen,
  FileText,
  CheckCircle2,
  Archive,
  RefreshCw,
  Calendar,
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

  const stats = useMemo(() => {
    const published = journals.filter(
      (journal) => (journal.status || "").toLowerCase() === "published"
    ).length;

    const draft = journals.filter(
      (journal) => (journal.status || "").toLowerCase() === "draft"
    ).length;

    const impactReports = journals.filter(
      (journal) => journal.resource_type === "impact_report"
    ).length;

    return {
      total: journals.length,
      published,
      draft,
      impactReports,
    };
  }, [journals]);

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
            <div className="admin-resource-cell">
              <div className="admin-resource-cover">
                <Image
                  src={journal.cover_image || PLACEHOLDER_COVER}
                  alt={journal.title || "Resource cover"}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="admin-resource-info">
                <Link
                  href={`/admin/journal/${journal.id}`}
                  className="admin-event-title-link"
                >
                  {journal.title}
                </Link>

                {journal.description ? (
                  <p className="admin-event-description">
                    {journal.description}
                  </p>
                ) : null}

                {journal.excerpt ? (
                  <p className="admin-resource-excerpt">
                    “{journal.excerpt}”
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
        cell: ({ row }) => (
          <Badge className="admin-badge-gold">
            {formatResourceType(row.original.resource_type)}
          </Badge>
        ),
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <Badge className="admin-badge-blue">
            {row.original.category || "—"}
          </Badge>
        ),
      },
      {
        accessorKey: "publication_date",
        header: "Published",
        cell: ({ row }) => (
          <div className="admin-date-cell">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>
              {formatDate(
                row.original.published_at || row.original.publication_date
              )}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "created_at",
        header: "Created",
        cell: ({ row }) => (
          <div className="admin-date-cell">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{formatDate(row.original.created_at)}</span>
          </div>
        ),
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
            <div className="admin-action-group">
              <Button
                variant="ghost"
                size="sm"
                asChild
                disabled={isUpdating || isDeleting}
                className="admin-action-btn edit"
              >
                <Link href={`/admin/journal/${journal.id}`}>
                  <Pencil className="h-4 w-4 text-blue-600" />
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => changeStatus(journal)}
                disabled={isUpdating || isDeleting}
                className={isPublished ? "admin-action-btn draft" : "admin-action-btn publish"}
              >
                {isUpdating ? (
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                ) : isPublished ? (
                  <Archive className="h-4 w-4 text-orange-600" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                asChild
                disabled={disabledDownload || isDeleting}
                className="admin-action-btn download"
              >
                <Link
                  href={pdfPath || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4 text-primary" />
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteJournal(journal)}
                disabled={isUpdating || isDeleting}
                className="admin-action-btn delete"
              >
                {isDeleting ? (
                  <Loader2 className="h-4 w-4 animate-spin text-red-600" />
                ) : (
                  <Trash2 className="h-4 w-4 text-red-600" />
                )}
              </Button>
            </div>
          );
        },
      },
    ],
    [changeStatus, deleteJournal, updatingId, deletingId]
  );

  return (
    <div className="admin-events-page">
      <section className="admin-page-hero">
        <div className="admin-page-hero-content">
          <div>
            <div className="admin-eyebrow">
              <BookOpen className="h-4 w-4" />
              Resources Management
            </div>

            <h1 className="admin-page-title">Manage Resources</h1>

            <p className="admin-page-subtitle">
              Create, publish, update, and organize NAMA Insight and Impact
              Report resources from one clean dashboard.
            </p>
          </div>

          <div className="admin-hero-actions">
            <Button
              variant="secondary"
              onClick={reload}
              disabled={loading}
              className="admin-hero-secondary-button"
            >
              <RefreshCw
                className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>

            <Button asChild className="admin-hero-button">
              <Link href="/admin/journal/new">
                <Plus className="mr-2 h-4 w-4" />
                New Resource
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.total}</div>
          <div className="admin-stat-label">Total Resources</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon green">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.published}</div>
          <div className="admin-stat-label">Published</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon gold">
              <FileText className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.draft}</div>
          <div className="admin-stat-label">Drafts</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon orange">
              <Archive className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.impactReports}</div>
          <div className="admin-stat-label">Impact Reports</div>
        </div>
      </section>

      <section className="admin-toolbar-card">
        <div className="admin-toolbar admin-toolbar-three">
          <div className="admin-search">
            <Search className="h-4 w-4" />

            <Input
              placeholder="Search by title, description, content, or excerpt..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="admin-filter-trigger w-full md:w-52">
              <Filter className="mr-2 h-4 w-4" />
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
            <SelectTrigger className="admin-filter-trigger w-full md:w-52">
              <Filter className="mr-2 h-4 w-4" />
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
      </section>

      {loading ? (
        <div className="admin-loading-state">Loading resources...</div>
      ) : (
        <div className="admin-table-card">
          <DataTable
            columns={columns}
            data={filteredJournals}
            rowSelection={rowSelection}
            onRowSelectionChange={setRowSelection}
            initialSorting={[{ id: "created_at", desc: true }]}
          />
        </div>
      )}

      {pagination && (
        <div className="admin-pagination-card">
          <span>
            Showing {(pagination.current_page - 1) * pagination.per_page + 1} to{" "}
            {Math.min(
              pagination.current_page * pagination.per_page,
              pagination.total
            )}{" "}
            of {pagination.total} entries
          </span>

          <span>
            Page {pagination.current_page} of {pagination.last_page}
          </span>
        </div>
      )}
    </div>
  );
}