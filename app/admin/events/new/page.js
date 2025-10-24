"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, RefreshCw, Globe, X } from "lucide-react";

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
import dynamic from "next/dynamic";

const EventDescriptionEditor = dynamic(
  () => import("../../component/EventDescriptionEditor"),
  { ssr: false }
);

const serializeTopics = (value) => {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean)
      .join(",");
  }
  return typeof value === "string" ? value : "";
};

export default function NewEventPage() {
  const router = useRouter();
  // const params = useParams(); // Removed
  // const id = params?.id; // Removed

  const { toast } = useToast();
  const currentStatus = "DRAFT";

  // const [event, setEvent] = useState(null); // Removed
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

    // NEW: persisted URLs for images
    coverImageUrl: "",
    galleryUrls: [],
  });

  const [errors, setErrors] = useState({});
  const [isSlugManual, setIsSlugManual] = useState(false);

  // NEW: local files + previews
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [galleryCaption, setGalleryCaption] = useState("");
  const [uploading, setUploading] = useState(false);

  const updateSlugFromName = () => {
    const newSlug = formData.eventName
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
    setFormData((prev) => ({ ...prev, eventSlug: newSlug }));
    setIsSlugManual(false);
  };

  const handleNameChange = (value) => {
    setFormData((prev) => ({ ...prev, eventName: value }));
    if (!isSlugManual && value) {
      const newSlug = value
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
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
    // Removed client-side slug uniqueness validation
    // if (formData.eventSlug && !store.isSlugUnique(formData.eventSlug, String(id))) {
    //   newErrors.eventSlug = "This slug is already in use";
    // }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------- NEW: image pick helpers ----------
  const onPickCover = (file) => {
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const onPickGallery = (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setGalleryFiles((prev) => [...prev, ...files]);
    setGalleryPreviews((prev) => [
      ...prev,
      ...files.map((f) => URL.createObjectURL(f)),
    ]);
  };

  const removeGalleryAt = (idx) => {
    setGalleryFiles((prev) => prev.filter((_, i) => i !== idx));
    setGalleryPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  // ---------- upload helpers ----------
  const uploadCover = async () => {
    if (!coverFile) return formData.coverImageUrl;

    const fd = new FormData();
    fd.append("cover", coverFile);

    const res = await fetch("/api/uploads/events", {
      method: "POST",
      body: fd,
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error(txt || `Cover upload failed (HTTP ${res.status})`);
    }

    const json = await res.json().catch(() => ({}));
    return json.coverUrl ?? formData.coverImageUrl ?? "";
  };

  const uploadGalleryImages = async (eventId) => {
    if (!eventId || galleryFiles.length === 0) {
      return { ok: true };
    }

    const fd = new FormData();
    galleryFiles.forEach((file) => {
      fd.append("add_images", file);
    });

    if (galleryCaption.trim()) {
      fd.append(
        "captions",
        JSON.stringify({
          0: galleryCaption.trim(),
          1: galleryCaption.trim(),
          2: galleryCaption.trim(),
          3: galleryCaption.trim(),
          4: galleryCaption.trim(),
        })
      );
    }

    const response = await fetch(`/api/events/${eventId}/manage_gallery/`, {
      method: "POST",
      body: fd,
    });

    if (!response.ok) {
      const txt = await response.text().catch(() => "");
      return {
        ok: false,
        message: txt || `Gallery upload failed (HTTP ${response.status})`,
      };
    }

    setGalleryFiles([]);
    setGalleryPreviews([]);
    setGalleryCaption("");

    const payload = await response.json().catch(() => null);
    return { ok: true, payload };
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      const coverUrl = await uploadCover();
      const topicsValue = serializeTopics(formData.topics);

      const request_payload = {
        ...formData,
        topics: topicsValue || undefined,
        eventDate: formData.eventDate
          ? new Date(formData.eventDate).toISOString()
          : undefined,
        eventSlug: formData.eventSlug || undefined,
        coverImageUrl: coverUrl || undefined,
        galleryUrls: undefined,
        status: "DRAFT",
      };

      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request_payload),
      });

      const text = await res.text().catch(() => "");
      if (!res.ok) {
        throw new Error(text || `HTTP ${res.status}`);
      }

      let created = null;
      if (text) {
        try {
          created = JSON.parse(text);
        } catch {
          // ignore parse errors when upstream returns plain text
        }
      }

      const hadGallery = galleryFiles.length > 0;
      const galleryCount = galleryFiles.length;
      let gallerySuccessNote = "";
      const eventId = created?.id;
      if (eventId && hadGallery) {
        const galleryResult = await uploadGalleryImages(eventId);
        if (!galleryResult.ok) {
          toast({
            title: "Gallery upload failed",
            description:
              galleryResult.message || "Images could not be uploaded.",
            variant: "destructive",
          });
        } else {
          gallerySuccessNote = `${galleryCount} gallery image${
            galleryCount === 1 ? "" : "s"
          } uploaded.`;
        }
      }

      const saveDescription = gallerySuccessNote
        ? `Saved successfully. ${gallerySuccessNote}`
        : "Saved successfully.";

      toast({ title: "Event created", description: saveDescription });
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
      setUploading(false);
    }
  };

  const handlePublish = async () => {
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors before publishing",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      const coverUrl = await uploadCover();
      const topicsValue = serializeTopics(formData.topics);

      const request_payload = {
        ...formData,
        topics: topicsValue || undefined,
        eventDate: formData.eventDate
          ? new Date(formData.eventDate).toISOString()
          : undefined,
        eventSlug: formData.eventSlug || undefined,
        status: "PUBLISHED",
        coverImageUrl: coverUrl || undefined,
        galleryUrls: undefined,
      };

      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request_payload),
      });

      const text = await res.text().catch(() => "");
      if (!res.ok) {
        throw new Error(text || `HTTP ${res.status}`);
      }

      let created = null;
      if (text) {
        try {
          created = JSON.parse(text);
        } catch {
          // ignore parse errors when upstream returns plain text
        }
      }

      const hadGallery = galleryFiles.length > 0;
      const galleryCount = galleryFiles.length;
      let gallerySuccessNote = "";
      const eventId = created?.id;
      if (eventId && hadGallery) {
        const galleryResult = await uploadGalleryImages(eventId);
        if (!galleryResult.ok) {
          toast({
            title: "Gallery upload failed",
            description:
              galleryResult.message || "Images could not be uploaded.",
            variant: "destructive",
          });
        } else {
          gallerySuccessNote = `${galleryCount} gallery image${
            galleryCount === 1 ? "" : "s"
          } uploaded.`;
        }
      }

      const publishDescription = gallerySuccessNote
        ? `The event has been published successfully. ${gallerySuccessNote}`
        : "The event has been published successfully.";

      toast({ title: "Event published", description: publishDescription });
      router.push("/admin/events");
    } catch (err) {
      toast({
        title: "Error",
        description:
          "Failed to publish event. " +
          (err?.message ? `Details: ${err.message}` : "Please try again."),
        variant: "destructive",
      });
    } finally {
      setUploading(false);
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
            <h1 className="text-2xl font-bold text-foreground">Create Event</h1>
            <p className="text-muted-foreground">
              Add a new event and upload gallery images.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <StatusBadge status={currentStatus} />
          <Button variant="outline" onClick={handleSave} disabled={uploading}>
            <Save className="mr-2 h-4 w-4" />
            {uploading ? "Uploading..." : "Save"}
          </Button>
          <Button onClick={handlePublish} disabled={uploading}>
            <Globe className="mr-2 h-4 w-4" />
            {uploading ? "Uploading..." : "Publish"}
          </Button>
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
                  placeholder="e.g., 2 hours, 1 day"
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
              <p className="text-xs text-muted-foreground mt-2">
                The HTML generated here will be sent as{" "}
                <code>eventDescriptionHTML</code>.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ---------- NEW: Images ---------- */}
        <Card>
          <CardHeader>
            <CardTitle>Images</CardTitle>
            <CardDescription>
              Upload a cover and an optional gallery
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Cover */}
            <div className="space-y-2">
              <Label>Cover image</Label>
              <div className="flex items-start gap-4">
                <div className="w-48 h-28 rounded-lg overflow-hidden bg-muted border border-border">
                  {coverPreview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverPreview}
                      alt="Cover preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
                      No image
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => onPickCover(e.target.files?.[0])}
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Recommended 1200×630 (JPG/PNG). Max ~5–10MB depending on
                    your server limits.
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="space-y-2">
              <Label>Gallery (optional)</Label>
              <Input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => onPickGallery(e.target.files)}
              />
              <div className="space-y-1">
                <Label htmlFor="galleryCaption" className="text-sm font-medium">
                  Caption (optional)
                </Label>
                <Input
                  id="galleryCaption"
                  value={galleryCaption}
                  onChange={(e) => setGalleryCaption(e.target.value)}
                  placeholder="Caption applied to uploaded images"
                />
              </div>
              {galleryPreviews.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-3">
                  {galleryPreviews.map((src, i) => (
                    <div key={i} className="relative group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`Gallery ${i + 1}`}
                        className="w-full h-28 object-cover rounded-lg border border-border"
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryAt(i)}
                        className="absolute top-1 right-1 hidden group-hover:flex items-center justify-center w-6 h-6 rounded-full bg-background/80 border border-border"
                        aria-label="Remove image"
                        title="Remove image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                You can add multiple images. Thumbnails will be generated on the
                fly by the browser here; originals are uploaded on Save/Publish.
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
