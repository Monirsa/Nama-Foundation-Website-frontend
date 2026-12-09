"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { toast as sonnerToast } from "sonner";
import { apiClient } from "@/lib/api-client";

import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Calendar,
  Eye,
  EyeOff,
  MapPin,
  Clock,
  CheckCircle2,
  FileText,
  Archive,
  ListChecks,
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
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function EventsIndexPage() {
  const { toast } = useToast();

  const [events, setEvents] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [rowSelection, setRowSelection] = useState({});

  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    title: "",
    description: "",
    onConfirm: () => {},
    variant: "default",
  });

  const reload = async () => {
    setLoading(true);

    try {
      const response = await apiClient.get(`/admin/events`);

      const payload = response?.data?.data;

      const list = Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload)
        ? payload
        : [];

      const pagination = payload && !Array.isArray(payload) ? payload : {};

      setEvents(list);
      setCount(pagination.total ?? list.length);
    } catch (e) {
      console.error("Failed to load events - Full error:", e);

      sonnerToast.error("Failed to load events", {
        description: String(e?.message || e),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const q = searchQuery.toLowerCase();

      const matchesSearch =
        (event.title || "").toLowerCase().includes(q) ||
        (event.description || "").toLowerCase().includes(q) ||
        (event.short_description || "").toLowerCase().includes(q) ||
        (event.location || "").toLowerCase().includes(q);

      const eventStatus = (event.status || "").toLowerCase();
      const filterStatus = statusFilter.toLowerCase();

      const matchesStatus =
        statusFilter === "all" || eventStatus === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [events, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const published = events.filter(
      (event) => (event.status || "").toLowerCase() === "published"
    ).length;

    const draft = events.filter(
      (event) => (event.status || "").toLowerCase() === "draft"
    ).length;

    const archived = events.filter(
      (event) => (event.status || "").toLowerCase() === "archived"
    ).length;

    return {
      total: count || events.length,
      published,
      draft,
      archived,
    };
  }, [events, count]);

  const handleStatusChange = async (eventId) => {
    try {
      setActionLoading(true);

      const currentEvent = events.find((event) => event.id === eventId);
      const currentStatus = (currentEvent?.status || "draft").toLowerCase();

      const toggledStatus = currentStatus === "draft" ? "published" : "draft";

      const response = await apiClient.patch(`/admin/events/${eventId}/status`, {
        status: toggledStatus,
      });

      const responseStatus = response?.data?.status || toggledStatus;

      const actionText =
        toggledStatus === "published" ? "published" : "moved to draft";

      sonnerToast.success(`Event ${actionText}`, {
        description: `Event has been ${actionText} successfully.`,
      });

      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === eventId ? { ...event, status: responseStatus } : event
        )
      );

      await new Promise((resolve) => setTimeout(resolve, 500));

      const timestamp = Date.now();
      const reloadResponse = await apiClient.get(`/admin/events?t=${timestamp}`);

      const reloadPayload = reloadResponse?.data?.data;

      const reloadList = Array.isArray(reloadPayload?.data)
        ? reloadPayload.data
        : Array.isArray(reloadPayload)
        ? reloadPayload
        : [];

      const reloadPagination =
        reloadPayload && !Array.isArray(reloadPayload) ? reloadPayload : {};

      setEvents(reloadList);
      setCount(reloadPagination.total ?? reloadList.length);
    } catch (e) {
      console.error("Status update failed:", e);

      sonnerToast.error("Update failed", {
        description: String(e?.message || e),
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = (eventId) => {
    setConfirmDialog({
      open: true,
      title: "Delete Event",
      description:
        "Are you sure you want to delete this event? This action cannot be undone.",
      variant: "destructive",
      onConfirm: async () => {
        try {
          setActionLoading(true);

          await apiClient.delete(`/admin/events/${eventId}`);
          await reload();

          sonnerToast.success("Event deleted", {
            description: "The event has been successfully deleted.",
          });
        } catch (e) {
          console.error("Delete failed:", e);

          sonnerToast.error("Delete failed", {
            description: String(e?.message || e),
          });
        } finally {
          setActionLoading(false);
          setConfirmDialog((prev) => ({ ...prev, open: false }));
        }
      },
    });
  };

  const handleBulkPublish = async () => {
    const selectedIds = Object.keys(rowSelection)
      .filter((id) => rowSelection[id])
      .map((x) => Number(x));

    if (selectedIds.length === 0) return;

    try {
      setActionLoading(true);

      await Promise.all(
        selectedIds.map((id) =>
          apiClient.patch(`/admin/events/${id}/status`, {
            status: "published",
          })
        )
      );

      setRowSelection({});
      await reload();

      sonnerToast.success("Events published", {
        description: `${selectedIds.length} event(s) have been published.`,
      });
    } catch (e) {
      sonnerToast.error("Bulk publish failed", {
        description: String(e?.message || e),
      });
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    return isNaN(date)
      ? "—"
      : date.toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
  };

  const formatDateTime = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    return isNaN(date)
      ? "—"
      : date.toLocaleString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        });
  };

  const columns = [
    createSelectionColumn(),
    {
      accessorKey: "title",
      header: "Event Name",
      cell: ({ row }) => (
        <div>
          <Link
            href={`/admin/events/${row.original.id}`}
            className="admin-event-title-link"
          >
            {row.getValue("title")}
          </Link>

          {row.original.short_description && (
            <p className="admin-event-description">
              {row.original.short_description}
            </p>
          )}
        </div>
      ),
    },
    {
      accessorKey: "start_date",
      header: "Start Date",
      cell: ({ row }) => (
        <div className="admin-date-cell">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{formatDateTime(row.getValue("start_date"))}</span>
        </div>
      ),
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => (
        <div className="admin-location-cell">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span>{row.getValue("location") || "—"}</span>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
    },
    {
      accessorKey: "updated_at",
      header: "Updated",
      cell: ({ row }) => (
        <div className="admin-updated-cell">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span>{formatDateTime(row.getValue("updated_at"))}</span>
        </div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const ev = row.original;
        const isPublished = (ev.status || "").toLowerCase() === "published";

        return (
          <TooltipProvider>
            <div className="admin-action-group">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="admin-action-btn edit"
                    disabled={actionLoading}
                  >
                    <Link href={`/admin/events/${ev.id}`}>
                      <Edit className="h-4 w-4 text-blue-600" />
                    </Link>
                  </Button>
                </TooltipTrigger>

                <TooltipContent>
                  <p>Edit Event</p>
                </TooltipContent>
              </Tooltip>

              {isPublished ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="admin-action-btn draft"
                      onClick={() => handleStatusChange(ev.id)}
                      disabled={actionLoading}
                    >
                      <EyeOff className="h-4 w-4 text-orange-600" />
                    </Button>
                  </TooltipTrigger>

                  <TooltipContent>
                    <p>Move to Draft</p>
                  </TooltipContent>
                </Tooltip>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="admin-action-btn publish"
                      onClick={() => handleStatusChange(ev.id)}
                      disabled={actionLoading}
                    >
                      <Eye className="h-4 w-4 text-green-600" />
                    </Button>
                  </TooltipTrigger>

                  <TooltipContent>
                    <p>Publish Event</p>
                  </TooltipContent>
                </Tooltip>
              )}

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="admin-action-btn delete"
                    onClick={() => handleDelete(ev.id)}
                    disabled={actionLoading}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </TooltipTrigger>

                <TooltipContent>
                  <p>Delete Event</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        );
      },
    },
  ];

  const selectedCount = Object.keys(rowSelection).filter(
    (id) => rowSelection[id]
  ).length;

  return (
    <div className="admin-events-page">
      <section className="admin-page-hero">
        <div className="admin-page-hero-content">
          <div>
            <div className="admin-eyebrow">
              <Calendar className="h-4 w-4" />
              Events Management
            </div>

            <h1 className="admin-page-title">Manage Events</h1>

            <p className="admin-page-subtitle">
              Create, publish, update, and organize NAMA Foundation events from
              one clean dashboard.
            </p>
          </div>

          <Button asChild className="admin-hero-button">
            <Link href="/admin/events/new">
              <Plus className="mr-2 h-4 w-4" />
              Add New Event
            </Link>
          </Button>
        </div>
      </section>

      <section className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <div className="admin-stat-icon">
              <ListChecks className="h-5 w-5" />
            </div>
          </div>

          <div className="admin-stat-value">{stats.total}</div>
          <div className="admin-stat-label">Total Events</div>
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

          <div className="admin-stat-value">{stats.archived}</div>
          <div className="admin-stat-label">Archived</div>
        </div>
      </section>

      <section className="admin-toolbar-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search className="h-4 w-4" />

            <Input
              placeholder="Search by event name, description, or location..."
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
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      {selectedCount > 0 && (
        <div className="admin-selected-bar">
          <span>{selectedCount} event(s) selected</span>

          <Button
            size="sm"
            onClick={handleBulkPublish}
            disabled={actionLoading}
          >
            Publish Selected
          </Button>
        </div>
      )}

      {loading ? (
        <div className="admin-loading-state">Loading events...</div>
      ) : filteredEvents.length === 0 ? (
        <div className="admin-empty-state">
          <div className="admin-empty-icon">
            <Calendar className="h-8 w-8" />
          </div>

          <h3>No events found</h3>

          <p>
            {searchQuery || statusFilter !== "all"
              ? "Try adjusting your search or filter."
              : "Start by creating your first event."}
          </p>

          <Button asChild className="mt-5">
            <Link href="/admin/events/new">
              <Plus className="mr-2 h-4 w-4" />
              Add New Event
            </Link>
          </Button>
        </div>
      ) : (
        <div className="admin-table-card">
          <DataTable
            columns={columns}
            data={filteredEvents}
            rowSelection={rowSelection}
            onRowSelectionChange={setRowSelection}
          />
        </div>
      )}

      <ConfirmDialog
        open={confirmDialog.open}
        onOpenChange={(open) =>
          setConfirmDialog((prev) => ({ ...prev, open }))
        }
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={confirmDialog.onConfirm}
        variant={confirmDialog.variant}
        confirmText={
          confirmDialog.variant === "destructive" ? "Delete" : "Confirm"
        }
      />
    </div>
  );
}