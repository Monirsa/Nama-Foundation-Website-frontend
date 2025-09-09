"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, RefreshCw, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/status-badge";
import { useToast } from "@/hooks/use-toast";
import { store } from "@/store";

export default function EditEventPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const { toast } = useToast();

  const [event, setEvent] = useState(null);
  const [formData, setFormData] = useState({
    eventName: "",
    eventSlug: "",
    eventTitle: "",
    eventType: "",
    eventDate: "",
    timeframe: "",
    location: "",
    miniDescription: "",
    eventDetails: "",
    topics: [],
    upcoming: false,
  });

  const [errors, setErrors] = useState({});
  const [isSlugManual, setIsSlugManual] = useState(false);

  useEffect(() => {
    if (!id) return;
    const foundEvent = store.getEvent(String(id));
    if (foundEvent) {
      setEvent(foundEvent);
      setFormData({
        eventName: foundEvent.eventName,
        eventSlug: foundEvent.eventSlug,
        eventTitle: foundEvent.eventTitle || "",
        eventType: foundEvent.eventType || "",
        eventDate: foundEvent.eventDate ? foundEvent.eventDate.slice(0, 16) : "",
        timeframe: foundEvent.timeframe || "",
        location: foundEvent.location || "",
        miniDescription: foundEvent.miniDescription || "",
        eventDetails: foundEvent.eventDetails || "",
        topics: foundEvent.topics || [],
        upcoming: !!foundEvent.upcoming,
      });
    } else {
      router.push("/admin/events");
    }
  }, [id, router]);

  const updateSlugFromName = () => {
    const newSlug = store.generateSlug(formData.eventName);
    setFormData((prev) => ({ ...prev, eventSlug: newSlug }));
    setIsSlugManual(false);
  };

  const handleNameChange = (value) => {
    setFormData((prev) => ({ ...prev, eventName: value }));
    if (!isSlugManual && value) {
      const newSlug = store.generateSlug(value);
      setFormData((prev) => ({ ...prev, eventSlug: newSlug }));
    }
  };

  const handleSlugChange = (value) => {
    setFormData((prev) => ({ ...prev, eventSlug: value }));
    setIsSlugManual(true);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.eventName.trim()) newErrors.eventName = "Event name is required";
    if (!formData.eventDate) newErrors.eventDate = "Event date is required";
    if (formData.eventSlug && !store.isSlugUnique(formData.eventSlug, String(id))) {
      newErrors.eventSlug = "This slug is already in use";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!id || !event) return;
    if (!validateForm()) {
      toast({ title: "Validation Error", description: "Please fix the errors in the form", variant: "destructive" });
      return;
    }
    try {
      const updates = {
        ...formData,
        eventDate: formData.eventDate ? new Date(formData.eventDate).toISOString() : event.eventDate,
        eventSlug: formData.eventSlug || store.generateSlug(formData.eventName),
      };
      const updatedEvent = store.updateEvent(String(id), updates);
      if (updatedEvent) {
        setEvent(updatedEvent);
        toast({ title: "Event updated", description: "Your changes have been saved." });
        router.push("/admin/events");
      }
    } catch {
      toast({ title: "Error", description: "Failed to update event. Please try again.", variant: "destructive" });
    }
  };

  const handlePublish = () => {
    if (!id || !event) return;
    if (!validateForm()) {
      toast({ title: "Validation Error", description: "Please fix the errors before publishing", variant: "destructive" });
      return;
    }
    try {
      const updates = {
        ...formData,
        eventDate: formData.eventDate ? new Date(formData.eventDate).toISOString() : event.eventDate,
        eventSlug: formData.eventSlug || store.generateSlug(formData.eventName),
        status: "PUBLISHED",
      };
      const updatedEvent = store.updateEvent(String(id), updates);
      if (updatedEvent) {
        setEvent(updatedEvent);
        toast({ title: "Event published", description: "The event has been published successfully." });
        router.push("/admin/events");
      }
    } catch {
      toast({ title: "Error", description: "Failed to publish event. Please try again.", variant: "destructive" });
    }
  };

  if (!event) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => router.push("/admin/events")} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Edit Event</h1>
            <p className="text-muted-foreground">Update event details and content</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <StatusBadge status={event.status} />
          <Button variant="outline" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
          {event.status !== "PUBLISHED" && (
            <Button onClick={handlePublish}>
              <Globe className="mr-2 h-4 w-4" />
              Publish
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Core details about your event</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="eventName">Event Name *</Label>
                <Input
                  id="eventName"
                  value={formData.eventName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Enter event name"
                />
                {errors.eventName && <p className="text-sm text-destructive">{errors.eventName}</p>}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="eventSlug">Event Slug</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={updateSlugFromName}
                    disabled={!formData.eventName}
                  >
                    <RefreshCw className="mr-1 h-3 w-3" />
                    Update from title
                  </Button>
                </div>
                <Input
                  id="eventSlug"
                  value={formData.eventSlug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  placeholder="event-slug"
                />
                {errors.eventSlug && <p className="text-sm text-destructive">{errors.eventSlug}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventTitle">Event Title</Label>
              <Input
                id="eventTitle"
                value={formData.eventTitle}
                onChange={(e) => setFormData((prev) => ({ ...prev, eventTitle: e.target.value }))}
                placeholder="Descriptive title for the event"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventType">Event Type</Label>
              <Select
                value={formData.eventType}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, eventType: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Conference">Conference</SelectItem>
                  <SelectItem value="Workshop">Workshop</SelectItem>
                  <SelectItem value="Webinar">Webinar</SelectItem>
                  <SelectItem value="Meetup">Meetup</SelectItem>
                  <SelectItem value="Training">Training</SelectItem>
                  <SelectItem value="Panel">Panel</SelectItem>
                  <SelectItem value="Networking">Networking</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Schedule & Location</CardTitle>
            <CardDescription>When and where the event takes place</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="eventDate">Event Date *</Label>
                <Input
                  id="eventDate"
                  type="datetime-local"
                  value={formData.eventDate}
                  onChange={(e) => setFormData((prev) => ({ ...prev, eventDate: e.target.value }))}
                />
                {errors.eventDate && <p className="text-sm text-destructive">{errors.eventDate}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeframe">Timeframe</Label>
                <Input
                  id="timeframe"
                  value={formData.timeframe}
                  onChange={(e) => setFormData((prev) => ({ ...prev, timeframe: e.target.value }))}
                  placeholder="e.g., 2 hours, 1 day"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                placeholder="Event location or 'Online'"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content</CardTitle>
            <CardDescription>Event descriptions and details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="miniDescription">Mini Description</Label>
              <Textarea
                id="miniDescription"
                value={formData.miniDescription}
                onChange={(e) => setFormData((prev) => ({ ...prev, miniDescription: e.target.value }))}
                placeholder="Brief description for listings"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventDetails">Event Details</Label>
              <Textarea
                id="eventDetails"
                value={formData.eventDetails}
                onChange={(e) => setFormData((prev) => ({ ...prev, eventDetails: e.target.value }))}
                placeholder="Detailed event description"
                rows={6}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Meta Settings</CardTitle>
            <CardDescription>Additional event configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="upcoming"
                checked={formData.upcoming}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, upcoming: checked }))}
              />
              <Label htmlFor="upcoming">Mark as upcoming event</Label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
