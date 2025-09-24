"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { DataTable, createSelectionColumn } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { store } from "@/store"; // keep if you still want local actions for now

export default function EventsIndexPage() {
  const { toast } = useToast();

  // --- NEW: bootstrap from API instead of local store
  const [events, setEvents] = useState([]);
  const [count, setCount] = useState(0); // if you need total later
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/events", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        // Expecting { count, next, previous, results: [...] }
        const list = Array.isArray(data?.results) ? data.results : [];
        if (!cancelled) {
          setEvents(list);
          setCount(data?.count ?? list.length);
        }
      } catch (e) {
        if (!cancelled) {
          toast({
            title: "Failed to load events",
            description: String(e?.message || e),
            variant: "destructive",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [toast]);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        (event.eventName || "").toLowerCase().includes(q) ||
        (event.eventSlug || "").toLowerCase().includes(q) ||
        (event.location || "").toLowerCase().includes(q);

      const matchesStatus = statusFilter === "all" || event.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [events, searchQuery, statusFilter]);

  // Keep your existing local actions for now (optional to replace with API later)
  const handleStatusChange = (eventId, newStatus) => {
    const updatedEvent = store.updateEvent(eventId, { status: newStatus });
    if (updatedEvent) {
      // Ideally: re-fetch from API; for demo we just sync local
      setEvents((prev) => prev.map((e) => (e.id === eventId ? { ...e, status: newStatus } : e)));
      toast({ title: "Event updated", description: `Event status changed to ${String(newStatus).toLowerCase()}.` });
    }
  };

  const handleDelete = (eventId) => {
    setConfirmDialog({
      open: true,
      title: "Delete Event",
      description: "Are you sure you want to delete this event? This action cannot be undone.",
      variant: "destructive",
      onConfirm: () => {
        if (store.deleteEvent(eventId)) {
          setEvents((prev) => prev.filter((e) => e.id !== eventId));
          toast({ title: "Event deleted", description: "The event has been successfully deleted." });
        }
        setConfirmDialog((prev) => ({ ...prev, open: false }));
      },
    });
  };

  const handleBulkDelete = () => {
    const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]).map((x) => Number(x));
    if (selectedIds.length === 0) return;

    setConfirmDialog({
      open: true,
      title: "Delete Events",
      description: `Are you sure you want to delete ${selectedIds.length} event(s)? This action cannot be undone.`,
      variant: "destructive",
      onConfirm: () => {
        selectedIds.forEach((id) => store.deleteEvent(id));
        setEvents((prev) => prev.filter((e) => !selectedIds.includes(e.id)));
        setRowSelection({});
        toast({ title: "Events deleted", description: `${selectedIds.length} event(s) have been successfully deleted.` });
        setConfirmDialog((prev) => ({ ...prev, open: false }));
      },
    });
  };

  const handleBulkPublish = () => {
    const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]).map((x) => Number(x));
    if (selectedIds.length === 0) return;

    selectedIds.forEach((id) => store.updateEvent(id, { status: "PUBLISHED" }));
    setEvents((prev) => prev.map((e) => (selectedIds.includes(e.id) ? { ...e, status: "PUBLISHED" } : e)));
    setRowSelection({});
    toast({ title: "Events published", description: `${selectedIds.length} event(s) have been published.` });
  };

  const columns = [
    createSelectionColumn(),
    {
      accessorKey: "eventName",
      header: "Event Name",
      cell: ({ row }) => (
        <div>
          <Link href={`/admin/events/${row.original.id}`} className="font-medium text-primary hover:text-primary/80">
            {row.getValue("eventName")}
          </Link>
          {row.original.eventTitle && <p className="text-sm text-muted-foreground">{row.original.eventTitle}</p>}
        </div>
      ),
    },
    {
      accessorKey: "eventDate",
      header: "Start Date",
      cell: ({ row }) => {
        const date = new Date(row.getValue("eventDate"));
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
      accessorKey: "updatedAt",
      header: "Updated",
      cell: ({ row }) => {
        const d = row.getValue("updatedAt");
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
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/admin/events/${ev.id}`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStatusChange(ev.id, nextStatus)}>
                {ev.status === "PUBLISHED" ? "Unpublish" : "Publish"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDelete(ev.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const selectedCount = Object.keys(rowSelection).filter((id) => rowSelection[id]).length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Events</h1>
          <p className="text-muted-foreground">Manage your events and their content</p>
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

      {loading ? (
        <div className="py-12 text-center text-muted-foreground">Loading events…</div>
      ) : filteredEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="p-6 bg-muted rounded-full mb-4">
            <Calendar className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No events found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || statusFilter !== "all" ? "Try adjusting your search or filters" : "Get started by creating your first event"}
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
        confirmText={confirmDialog.variant === "destructive" ? "Delete" : "Confirm"}
      />
    </div>
  );
}
