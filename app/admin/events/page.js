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
// import { store } from "@/store"; // optional: not used for API actions now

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

    console.log("ADMIN EVENTS RESPONSE:", response);

    const payload = response?.data?.data;
    const list = Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload)
      ? payload
      : [];

    const pagination =
      payload && !Array.isArray(payload)
        ? payload
        : {};

    setEvents(list);
    setCount(pagination.total ?? list.length);
  } catch (e) {
    console.error("Failed to load events - Full error:", e);
    console.error("Error message:", e.message);
    console.error("Error status:", e.status);
    console.error("Error response:", e.response);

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
        (event.location || "").toLowerCase().includes(q);

      // Normalize status comparison (API returns lowercase)
      const eventStatus = (event.status || "").toLowerCase();
      const filterStatus = statusFilter.toLowerCase();
      const matchesStatus =
        statusFilter === "all" || eventStatus === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [events, searchQuery, statusFilter]);

  // ---- API actions ----
  const handleStatusChange = async (eventId, newStatus) => {
    try {
      setActionLoading(true);

      // Find the current event to get its current status
      const currentEvent = events.find((e) => e.id === eventId);
      const currentStatus = (currentEvent?.status || "draft").toLowerCase();

      // Toggle status: if draft -> published, if published -> draft
      const toggledStatus = currentStatus === "draft" ? "published" : "draft";

      // Use PATCH method to /admin/events/{id}/status with JSON body
      // Format: PATCH /admin/events/{id}/status
      // Body: { "status": "published" } if current is draft, or { "status": "draft" } if current is published
      const response = await apiClient.patch(
        `/admin/events/${eventId}/status`,
        {
          status: toggledStatus,
        }
      );

      // Get the updated status from the response
      const responseStatus = response?.data?.status || toggledStatus;

      const actionText =
        toggledStatus === "published" ? "published" : "moved to draft";
      sonnerToast.success(`Event ${actionText}`, {
        description: `Event has been ${actionText} successfully.`,
      });

      // Update the event in the local state immediately with the response status
      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === eventId ? { ...event, status: responseStatus } : event
        )
      );

      // Reload events list after status update to get fresh data from server
      // Add cache-busting parameter and small delay to ensure backend has processed the update
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Force a fresh reload by fetching events again with cache-busting
      const timestamp = Date.now();
      const reloadResponse = await apiClient.get(`/admin/events?t=${timestamp}`);

      const reloadPayload = reloadResponse?.data?.data;
      const reloadList = Array.isArray(reloadPayload?.data)
        ? reloadPayload.data
        : Array.isArray(reloadPayload)
        ? reloadPayload
        : [];

      const reloadPagination =
        reloadPayload && !Array.isArray(reloadPayload)
          ? reloadPayload
          : {};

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
      // Use PATCH /admin/events/{id}/status with JSON body { "status": "published" }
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

  const columns = [
    createSelectionColumn(),
    {
      accessorKey: "title",
      header: "Event Name",
      cell: ({ row }) => (
        <div>
          <Link
            href={`/admin/events/${row.original.id}`}
            className="font-medium text-primary hover:text-primary/80"
          >
            {row.getValue("title")}
          </Link>
          {row.original.short_description && (
            <p className="text-sm text-muted-foreground">
              {row.original.short_description}
            </p>
          )}
        </div>
      ),
    },
    {
      accessorKey: "start_date",
      header: "Start Date",
      cell: ({ row }) => {
        const date = new Date(row.getValue("start_date"));
        return isNaN(date) ? "—" : date.toLocaleString();
      },
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => row.getValue("location") || "—",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
    },
    {
      accessorKey: "updated_at",
      header: "Updated",
      cell: ({ row }) => {
        const d = row.getValue("updated_at");
        if (!d) return "—";
        const date = new Date(d);
        return isNaN(date) ? "—" : date.toLocaleString();
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const ev = row.original;

        return (
          <TooltipProvider>
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2 hover:bg-blue-50"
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

              {(ev.status || "").toLowerCase() === "published" ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-2 hover:bg-orange-50"
                      onClick={() => handleStatusChange(ev.id, "DRAFT")}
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
                      className="h-8 px-2 hover:bg-green-50"
                      onClick={() => handleStatusChange(ev.id, "PUBLISHED")}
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
                    className="h-8 px-2 hover:bg-red-50"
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
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Events</h1>
          <p className="text-muted-foreground">
            Manage your events and their content
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/events/new">
            <Plus className="mr-2 h-4 w-4" />
            Add New Event
          </Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search events..."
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
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {selectedCount > 0 && (
        <div className="flex items-center gap-2 p-4 bg-primary/5 rounded-lg">
          <span className="text-sm font-medium">
            {selectedCount} event(s) selected
          </span>
          <Button
            size="sm"
            onClick={handleBulkPublish}
            disabled={actionLoading}
          >
            Publish Selected
          </Button>
          {/* Add bulk unpublish similarly if you want */}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-muted-foreground">
          Loading events…
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="p-6 bg-muted rounded-full mb-4">
            <Calendar className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No events found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || statusFilter !== "all"
              ? "Try adjusting your search or filters"
              : "Get started by creating your first event"}
          </p>
          <Button asChild>
            <Link href="/admin/events/new">
              <Plus className="mr-2 h-4" />
              Add New Event
            </Link>
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={filteredEvents}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
        />
      )}

      <ConfirmDialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog((prev) => ({ ...prev, open }))}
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