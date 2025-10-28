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
  MoreHorizontal,
  Edit,
  Trash2,
  Calendar,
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable, createSelectionColumn } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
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
      console.log("Reloading events...");
      const response = await apiClient.get(`/events?t=${Date.now()}`);
      console.log("Events response:", response);

      // Handle the new response structure
      const list = Array.isArray(response?.data?.data)
        ? response.data.data
        : [];
      const pagination = response?.data || {};

      console.log(
        "Reloaded events:",
        list.map((e) => ({ id: e.id, title: e.title, status: e.status }))
      );
      setEvents(list);
      setCount(pagination.total ?? list.length);
    } catch (e) {
      console.error("Failed to load events:", e);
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

      const matchesStatus =
        statusFilter === "all" || event.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [events, searchQuery, statusFilter]);

  // ---- API actions ----
  const handleStatusChange = async (eventId, newStatus) => {
    try {
      setActionLoading(true);

      if (newStatus === "PUBLISHED") {
        // Use the dedicated publish endpoint for publishing
        console.log(`Publishing event ${eventId}...`);
        await apiClient.post(`/events/${eventId}/publish/`);
        console.log(`Event ${eventId} published successfully`);
        sonnerToast.success("Event published", {
          description: "Event has been published successfully.",
        });
        console.log("Reloading events after publish...");
        await reload();
      } else {
        // Use direct status update for other statuses (DRAFT, etc.)
        await apiClient.patch(`/events/${eventId}`, { status: newStatus });
        await reload();
        sonnerToast.success("Event updated", {
          description: `Event status changed to ${String(
            newStatus
          ).toLowerCase()}.`,
        });
      }
    } catch (e) {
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
          await apiClient.delete(`/events/${eventId}`);
          await reload();
          sonnerToast.success("Event deleted", {
            description: "The event has been successfully deleted.",
          });
        } catch (e) {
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
        selectedIds.map((id) => apiClient.post(`/events/${id}/publish/`))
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
        const nextStatus = ev.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-8 w-8 p-0 hover:bg-gray-100"
                disabled={actionLoading}
              >
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4 text-gray-600" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="bottom"
              align="end"
              className="w-40 shadow-lg border"
              sideOffset={4}
              alignOffset={0}
              style={{ zIndex: 9999 }}
            >
              <DropdownMenuItem
                asChild
                className="cursor-pointer hover:bg-blue-50"
              >
                <Link
                  href={`/admin/events/${ev.id}`}
                  className="flex items-center py-2 px-3 w-full"
                >
                  <Edit className="mr-3 h-4 w-4 text-blue-600" />
                  <span className="font-medium">Edit Event</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => handleStatusChange(ev.id, nextStatus)}
                className="cursor-pointer hover:bg-green-50 py-2 px-3"
              >
                <div className="flex items-center w-full">
                  {ev.status === "PUBLISHED" ? (
                    <div className="mr-3 h-4 w-4 rounded-full bg-orange-100 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                    </div>
                  ) : (
                    <div className="mr-3 h-4 w-4 rounded-full bg-green-100 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    </div>
                  )}
                  <span className="font-medium">
                    {ev.status === "PUBLISHED"
                      ? "Unpublish Event"
                      : "Publish Event"}
                  </span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => handleDelete(ev.id)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 cursor-pointer py-2 px-3"
              >
                <Trash2 className="mr-3 h-4 w-4" />
                <span className="font-medium">Delete Event</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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
            <SelectItem value="DRAFT">Draft</SelectItem>
            <SelectItem value="PUBLISHED">Published</SelectItem>
            <SelectItem value="ARCHIVED">Archived</SelectItem>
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
