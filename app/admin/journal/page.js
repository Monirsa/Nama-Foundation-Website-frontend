"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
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
import { Filter, Search, Download, Plus, Loader2 } from "lucide-react";

const STATUS_FILTERS = [
  { value: "ALL", label: "All statuses" },
  { value: "DRAFT", label: "Draft" },
  { value: "PUBLISHED", label: "Published" },
];

const PLACEHOLDER_COVER = "/img/image.png";

const normalizeTags = (tags) => {
  if (Array.isArray(tags)) return tags;
  if (typeof tags === "string") {
    try {
      const parsed = JSON.parse(tags);
      if (Array.isArray(parsed)) return parsed;
    } catch (err) {
      // fall back to comma-separated parsing if JSON parse fails
    }
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
};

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

  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [rowSelection, setRowSelection] = useState({});

  const reload = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/journals/", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const payload = await res.json();
      const list = Array.isArray(payload?.results)
        ? payload.results
        : Array.isArray(payload)
        ? payload
        : [];

      const normalized = list.map((item, index) => {
        const statusValue = item.status ? String(item.status).toUpperCase() : "DRAFT";
        return {
          id: item.id ?? index + 1,
          title: item.title ?? "Untitled journal",
          description: item.description ?? "",
          author: item.author ?? "Unknown author",
          publication_date: item.publication_date ?? null,
          category: item.category ?? "general",
          tags: normalizeTags(item.tags),
          status: statusValue,
          cover_image: resolveAssetPath(item.cover_image),
          pdf_file: resolveAssetPath(item.pdf_file, ""),
        };
      });

      setJournals(normalized);
    } catch (error) {
      console.error("Failed to load journals", error);
      toast({
        title: "Failed to load journals",
        description: error?.message ?? "An unexpected error occurred.",
        variant: "destructive",
      });
      setJournals([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredJournals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return journals.filter((journal) => {
      const matchesStatus =
        statusFilter === "ALL" || journal.status === statusFilter;
      if (!query) return matchesStatus;
      const blob = `${journal.title} ${journal.description} ${journal.author} ${journal.tags?.join(" ")}`
        .toLowerCase();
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

      setUpdatingId(journal.id);
      try {
        const response = await fetch(`/api/journals/?id=${journal.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: nextStatus }),
        });

        const text = await response.text();
        if (!response.ok) {
          let message = `HTTP ${response.status}`;
          if (text) {
            try {
              const data = JSON.parse(text);
              message = data?.detail || data?.error || JSON.stringify(data);
            } catch {
              message = text;
            }
          }
          throw new Error(message);
        }

        let payload = null;
        if (text) {
          try {
            payload = JSON.parse(text);
          } catch {
            // ignore parse errors for non-json responses
          }
        }

        const finalStatus = payload?.status
          ? String(payload.status).toUpperCase()
          : String(nextStatus).toUpperCase();

        setJournals((prev) =>
          prev.map((item) =>
            item.id === journal.id ? { ...item, status: finalStatus } : item
          )
        );

        toast({
          title: "Status updated",
          description: `Journal is now ${finalStatus === "PUBLISHED" ? "published" : "in draft"}.`,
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

  const columns = useMemo(
    () => [
      createSelectionColumn(),
      {
        accessorKey: "title",
        header: "Journal",
        cell: ({ row }) => {
          const journal = row.original;
          return (
            <div className="flex gap-3">
              <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-md border">
                <Image
                  src={journal.cover_image || PLACEHOLDER_COVER}
                  alt={journal.title || "Journal cover"}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <p className="font-medium text-foreground">{journal.title}</p>
                <p className="text-xs text-muted-foreground">By {journal.author}</p>
                {journal.description ? (
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {journal.description}
                  </p>
                ) : null}
                {journal.tags?.length ? (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {journal.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-[10px] uppercase tracking-wide"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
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
          <Badge variant="secondary" className="capitalize">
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
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const journal = row.original;
          const pdfPath = journal.pdf_file;
          const disabledDownload = !pdfPath || pdfPath === "/";
          const isPublished = journal.status === "PUBLISHED";
          const nextStatus = isPublished ? "DRAFT" : "PUBLISHED";
          const isUpdating = updatingId === journal.id;

          return (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={isPublished ? "outline" : "default"}
                size="sm"
                onClick={() => changeStatus(journal, nextStatus)}
                disabled={isUpdating}
              >
                {isUpdating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {isPublished ? "Mark Draft" : "Publish"}
              </Button>
              <Button variant="outline" size="sm" asChild disabled={disabledDownload}>
                <Link href={pdfPath || "#"} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Link>
              </Button>
            </div>
          );
        },
      },
    ],
    [changeStatus, updatingId]
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Research Journals</h1>
          <p className="text-muted-foreground">
            Manage published and in-progress journal entries for the foundation.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={reload} disabled={loading}>
            Refresh
          </Button>
          <Button asChild>
            <Link href="/admin/journal/new">
              <Plus className="mr-2 h-4 w-4" /> New Journal
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by title, author, or tag..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-52">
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
      </div>

      {loading ? (
        <div className="py-12 text-center text-muted-foreground">
          Loading journals…
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={filteredJournals}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
        />
      )}
    </div>
  );
}
