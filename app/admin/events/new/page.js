"use client";
import "quill/dist/quill.snow.css";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, RefreshCw, X } from "lucide-react";

// import "react-quill/dist/quill.snow.css";
// const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/status-badge";
import { useToast } from "@/hooks/use-toast";
import { store } from "@/store";
import EventDescriptionEditor from "../../component/EventDescriptionEditor";

export default function NewEventPage() {
  const router = useRouter();
  const { toast } = useToast();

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
    eventDescriptionHTML: "",
    imagePath: "",
    topics: [],
    upcoming: false,
    status: "DRAFT",
  });

  const [topicInput, setTopicInput] = useState("");
  const [errors, setErrors] = useState({});
  const [isSlugManual, setIsSlugManual] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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
    if (!formData.eventName.trim())
      newErrors.eventName = "Event name is required";
    if (!formData.eventDate) newErrors.eventDate = "Event date is required";
    if (formData.eventSlug && !store.isSlugUnique(formData.eventSlug)) {
      newErrors.eventSlug = "This slug is already in use";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addTopic = (topic) => {
    const t = (topic ?? topicInput).trim();
    if (t && !formData.topics.includes(t)) {
      setFormData((prev) => ({ ...prev, topics: [...prev.topics, t] }));
    }
    setTopicInput("");
  };

  const removeTopic = (topic) => {
    setFormData((prev) => ({
      ...prev,
      topics: prev.topics.filter((x) => x !== topic),
    }));
  };

  const toIsoZ = (dtLocal) => {
    if (!dtLocal) return "";
    const d = new Date(dtLocal);
    return d.toISOString();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      const eventSlug =
        formData.eventSlug || store.generateSlug(formData.eventName);

      const request_payload = {
        eventSlug,
        eventName: formData.eventName,
        eventTitle: formData.eventTitle,
        eventType: formData.eventType,
        eventDate: toIsoZ(formData.eventDate),
        timeframe: formData.timeframe,
        location: formData.location,
        eventDetails: formData.eventDetails,
        miniDescription: formData.miniDescription,
        topics:
          Array.isArray(formData.topics) && formData.topics.length
            ? formData.topics.join(", ")
            : "",
        eventDescriptionHTML: formData.eventDescriptionHTML,
        imagePath: formData.imagePath,
        status: formData.status,
        upcoming: formData.upcoming,
      };

      const res = await await fetch("/api/events", {
        // <— Next proxy, not Django directly
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventSlug:
            formData.eventSlug || store.generateSlug(formData.eventName),
          eventName: formData.eventName,
          eventTitle: formData.eventTitle,
          eventType: formData.eventType,
          eventDate: toIsoZ(formData.eventDate),
          timeframe: formData.timeframe,
          location: formData.location,
          eventDetails: formData.eventDetails,
          miniDescription: formData.miniDescription,
          topics: formData.topics.join(", "),
          eventDescriptionHTML: formData.eventDescriptionHTML,
          imagePath: formData.imagePath,
          status: formData.status,
          upcoming: formData.upcoming,
        }),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(txt || `HTTP ${res.status}`);
      }

      toast({ title: "Event created", description: "Saved successfully." });
      router.push("/admin/events");
    } catch (err) {
      toast({
        title: "Error",
        description:
          "Failed to create event. " +
          (err?.message ? `Details: ${err.message}` : "Please try again."),
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={() => router.push("/admin/events")}
            className="p-2"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">New Event</h1>
            <p className="text-muted-foreground">
              Create a new event for your CMS
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <StatusBadge status={formData.status} />
          <Button onClick={handleSubmit} disabled={submitting}>
            <Save className="mr-2 h-4 w-4" />
            {submitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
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
                {errors.eventName && (
                  <p className="text-sm text-destructive">{errors.eventName}</p>
                )}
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
                {errors.eventSlug && (
                  <p className="text-sm text-destructive">{errors.eventSlug}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventTitle">Event Title</Label>
              <Input
                id="eventTitle"
                value={formData.eventTitle}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    eventTitle: e.target.value,
                  }))
                }
                placeholder="Descriptive title for the event"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventType">Event Type</Label>
              <Select
                value={formData.eventType}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, eventType: value }))
                }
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
            <CardDescription>
              When and where the event takes place
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="eventDate">Event Date *</Label>
                <Input
                  id="eventDate"
                  type="datetime-local"
                  value={formData.eventDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      eventDate: e.target.value,
                    }))
                  }
                />
                {errors.eventDate && (
                  <p className="text-sm text-destructive">{errors.eventDate}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeframe">Timeframe</Label>
                <Input
                  id="timeframe"
                  value={formData.timeframe}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      timeframe: e.target.value,
                    }))
                  }
                  placeholder="e.g., 9:00 AM - 6:00 PM"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, location: e.target.value }))
                }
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
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    miniDescription: e.target.value,
                  }))
                }
                placeholder="Brief description for listings"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventDetails">Event Details</Label>
              <Textarea
                id="eventDetails"
                value={formData.eventDetails}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    eventDetails: e.target.value,
                  }))
                }
                placeholder="Detailed event description"
                rows={6}
              />
            </div>

            <div className="space-y-2">
              <Label>Event Description (HTML Editor)</Label>
              <EventDescriptionEditor
                value={formData.eventDescriptionHTML}
                onChange={(html) =>
                  setFormData((prev) => ({
                    ...prev,
                    eventDescriptionHTML: html,
                  }))
                }
              />
              <p className="text-xs text-muted-foreground">
                The HTML generated here will be sent as{" "}
                <code>eventDescriptionHTML</code> inside{" "}
                <code>request_payload</code>.
              </p>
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
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, upcoming: checked }))
                }
              />
              <Label htmlFor="upcoming">Mark as upcoming event</Label>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imagePath">Image Path</Label>
              <Input
                id="imagePath"
                value={formData.imagePath}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    imagePath: e.target.value,
                  }))
                }
                placeholder="events/covers/your-image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, status: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DRAFT">DRAFT</SelectItem>
                  <SelectItem value="PUBLISHED">PUBLISHED</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Topics</Label>
              <div className="flex gap-2">
                <Input
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder="Add a topic, e.g., AI"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTopic();
                    }
                  }}
                />
                <Button type="button" onClick={() => addTopic()}>
                  Add
                </Button>
              </div>
              {formData.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {formData.topics.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full border px-3 py-1 text-sm"
                    >
                      {t}
                      <button
                        type="button"
                        className="ml-2 opacity-70 hover:opacity-100"
                        onClick={() => removeTopic(t)}
                        aria-label={`Remove ${t}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                Will be sent to API as a comma-separated string.
              </p>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
