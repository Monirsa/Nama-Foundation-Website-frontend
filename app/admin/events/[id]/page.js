"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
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
import { toast as sonnerToast } from "sonner";
import dynamic from "next/dynamic";

const EventDescriptionEditor = dynamic(
  () => import("../../component/EventDescriptionEditor"),
  { ssr: false }
);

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
    eventDescriptionHTML: "",
    topics: "",
    upcoming: false,
    status: "DRAFT",

    // NEW: persisted URLs for images
    imageUrl: "",
    galleryUrls: [],
  });

  const [errors, setErrors] = useState({});
  const [isSlugManual, setIsSlugManual] = useState(false);

  // NEW: local files + previews
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchEvent = async () => {
      try {
        const res = await fetch(`/api/events/${id}/`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const foundEvent = await res.json();
        setEvent(foundEvent);
        const newFormData = {
          eventName: foundEvent.eventName || "",
          eventSlug: foundEvent.eventSlug || "",
          eventTitle: foundEvent.eventTitle || "",
          eventType: foundEvent.eventType || "",
          eventDate: foundEvent.eventDate
            ? foundEvent.eventDate.slice(0, 16)
            : "",
          timeframe: foundEvent.timeframe || "",
          location: foundEvent.location || "",
          miniDescription: foundEvent.miniDescription || "",
          eventDetails: foundEvent.eventDetails || "",
          eventDescriptionHTML: foundEvent.eventDescriptionHTML || "",
          topics: foundEvent.topics || "",
          upcoming: !!foundEvent.upcoming,
          status: foundEvent.status || "DRAFT",

          imageUrl: foundEvent.imageUrl || "",
          galleryUrls: Array.isArray(foundEvent.gallery)
            ? foundEvent.gallery.map((img) => img.image_url)
            : [],
        };
        setFormData(newFormData);

        // Default previews from existing URLs (if any)
        setCoverPreview(foundEvent.imageUrl || "");
        const galleryUrls = Array.isArray(foundEvent.gallery)
          ? foundEvent.gallery.map((img) => img.image_url)
          : [];
        setGalleryPreviews(galleryUrls);
        console.log("Setting gallery previews:", galleryUrls);
      } catch (error) {
        sonnerToast.error("Error", {
          description: `Failed to fetch event: ${error.message}`,
        });
        router.push("/admin/events");
      }
    };

    fetchEvent();
  }, [id, router, toast]);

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

  // ---------- NEW: upload to our API route and get URLs ----------
  const uploadImages = async () => {
    if (!coverFile && galleryFiles.length === 0)
      return {
        coverUrl: formData.imageUrl,
        galleryUrls: formData.galleryUrls,
      };

    try {
      setUploading(true);

      // Handle cover image upload separately if needed
      let coverUrl = formData.imageUrl;
      if (coverFile) {
        // For now, we'll handle cover image through the main event update
        // This could be enhanced to upload cover separately if needed
        coverUrl = URL.createObjectURL(coverFile); // Temporary URL for preview
      }

      // Handle gallery images through the manage_gallery endpoint
      let galleryUrls = formData.galleryUrls;
      if (galleryFiles.length > 0) {
        const fd = new FormData();
        galleryFiles.forEach((f) => fd.append("add_images", f));

        // Add captions if needed (empty for now)
        const captions = {};
        galleryFiles.forEach((_, index) => {
          captions[index] = "";
        });
        fd.append("captions", JSON.stringify(captions));

        const res = await fetch(`/api/events/${id}/manage_gallery/`, {
          method: "POST",
          body: fd,
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Gallery upload failed: ${errorText}`);
        }

        const galleryData = await res.json();
        console.log("Gallery upload response:", galleryData);

        // Extract gallery URLs from the response
        if (galleryData.gallery && Array.isArray(galleryData.gallery)) {
          galleryUrls = galleryData.gallery.map((img) => img.image_url);

          // Update the gallery previews with the new URLs
          setGalleryPreviews(galleryUrls);

          // Update form data with new gallery URLs
          setFormData((prev) => ({
            ...prev,
            galleryUrls: galleryUrls,
          }));

          // Update the event state with the new gallery data
          setEvent((prevEvent) => ({
            ...prevEvent,
            gallery: galleryData.gallery,
          }));
        }
      }

      return {
        coverUrl,
        galleryUrls,
      };
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!id) return;
    if (!validateForm()) {
      sonnerToast.error("Validation Error", {
        description: "Please fix the errors in the form",
      });
      return;
    }
    try {
      const uploaded = await uploadImages();

      const updates = {
        ...formData,
        eventDate: formData.eventDate
          ? new Date(formData.eventDate).toISOString()
          : undefined,
        eventSlug: formData.eventSlug || undefined, // Let backend generate if empty
        imageUrl: uploaded.coverUrl || undefined,
        galleryUrls: uploaded.galleryUrls || formData.galleryUrls || [],
      };

      const res = await fetch(`/api/events/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(txt || `HTTP ${res.status}`);
      }

      sonnerToast.success("Event updated", {
        description: "Your changes have been saved.",
      });

      // Refresh event data to get updated gallery
      const refreshRes = await fetch(`/api/events/${id}/`);
      if (refreshRes.ok) {
        const updatedEvent = await refreshRes.json();
        setEvent(updatedEvent);

        // Update gallery previews with fresh data
        if (updatedEvent.gallery && Array.isArray(updatedEvent.gallery)) {
          const newGalleryUrls = updatedEvent.gallery.map(
            (img) => img.image_url
          );
          setGalleryPreviews(newGalleryUrls);
          setFormData((prev) => ({
            ...prev,
            galleryUrls: newGalleryUrls,
          }));
        }
      }

      router.push("/admin/events");
    } catch (err) {
      sonnerToast.error("Error", {
        description: `Failed to update event: ${err.message}`,
      });
    }
  };

  const handlePublish = async () => {
    if (!id) return;
    if (!validateForm()) {
      sonnerToast.error("Validation Error", {
        description: "Please fix the errors before publishing",
      });
      return;
    }
    try {
      // First save the event with current data
      const uploaded = await uploadImages();

      const updates = {
        ...formData,
        eventDate: formData.eventDate
          ? new Date(formData.eventDate).toISOString()
          : undefined,
        eventSlug: formData.eventSlug || undefined, // Let backend generate if empty

        imageUrl: uploaded.coverUrl || undefined,
        galleryUrls: uploaded.galleryUrls || formData.galleryUrls || [],
      };

      const saveRes = await fetch(`/api/events/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!saveRes.ok) {
        const txt = await saveRes.text().catch(() => "");
        throw new Error(txt || `HTTP ${saveRes.status}`);
      }

      // Then publish the event using the dedicated publish endpoint
      const publishRes = await fetch(`/api/events/${id}/publish/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!publishRes.ok) {
        const txt = await publishRes.text().catch(() => "");
        throw new Error(txt || `HTTP ${publishRes.status}`);
      }

      sonnerToast.success("Event published", {
        description: "The event has been published successfully.",
      });

      // Refresh event data to get updated gallery
      const refreshRes = await fetch(`/api/events/${id}/`);
      if (refreshRes.ok) {
        const updatedEvent = await refreshRes.json();
        setEvent(updatedEvent);

        // Update gallery previews with fresh data
        if (updatedEvent.gallery && Array.isArray(updatedEvent.gallery)) {
          const newGalleryUrls = updatedEvent.gallery.map(
            (img) => img.image_url
          );
          setGalleryPreviews(newGalleryUrls);
          setFormData((prev) => ({
            ...prev,
            galleryUrls: newGalleryUrls,
          }));
        }
      }

      router.push("/admin/events");
    } catch (err) {
      sonnerToast.error("Error", {
        description: `Failed to publish event: ${err.message}`,
      });
    }
  };

  if (!event) {
    return <div className="p-6">Loading...</div>;
  }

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
            <h1 className="text-2xl font-bold text-foreground">Edit Event</h1>
            <p className="text-muted-foreground">
              Update event details and content
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <StatusBadge status={event.status} />
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Save className="mr-2 h-4 w-4" />
              Edit Event
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              {event.status !== "PUBLISHED" && (
                <Button onClick={handlePublish}>
                  <Globe className="mr-2 h-4 w-4" />
                  Publish
                </Button>
              )}
            </>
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
                  disabled={!isEditing}
                />
                {errors.eventName && (
                  <p className="text-sm text-destructive">{errors.eventName}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="eventSlug">Event Slug</Label>
                  {isEditing && (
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
                  )}
                </div>
                <Input
                  id="eventSlug"
                  value={formData.eventSlug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  placeholder="event-slug"
                  disabled={!isEditing}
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
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventType">Event Type</Label>
              <Select
                value={formData.eventType}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, eventType: value }))
                }
                disabled={!isEditing}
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
                  disabled={!isEditing}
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
                  disabled={!isEditing}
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
                disabled={!isEditing}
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
                disabled={!isEditing}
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
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label>Event Description (HTML Editor)</Label>
              {isEditing ? (
                <EventDescriptionEditor
                  value={formData.eventDescriptionHTML}
                  onChange={(html) =>
                    setFormData((prev) => ({
                      ...prev,
                      eventDescriptionHTML: html,
                    }))
                  }
                />
              ) : (
                <div
                  className="p-4 border rounded-md bg-gray-50"
                  dangerouslySetInnerHTML={{
                    __html:
                      formData.eventDescriptionHTML || "<p>No HTML content</p>",
                  }}
                />
              )}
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
                {isEditing ? (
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
                ) : (
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">
                      {coverPreview ? "Cover image is set" : "No cover image"}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Gallery */}
            <div className="space-y-2">
              <Label>Gallery (optional)</Label>
              {isEditing ? (
                <>
                  <Input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => onPickGallery(e.target.files)}
                  />
                  <p className="text-xs text-muted-foreground">
                    You can add multiple images. Thumbnails will be generated on
                    the fly by the browser here; originals are uploaded on
                    Save/Publish.
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {galleryPreviews.length > 0
                    ? `${galleryPreviews.length} gallery image(s) uploaded`
                    : "No gallery images"}
                </p>
              )}

              {galleryPreviews.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-3">
                  {galleryPreviews.map((src, i) => {
                    console.log(`Rendering gallery image ${i}:`, src);
                    return (
                      <div key={i} className="relative group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`Gallery ${i + 1}`}
                          className="w-full h-28 object-cover rounded-lg border border-border"
                          onError={(e) => {
                            console.error(
                              `Failed to load gallery image ${i}:`,
                              src
                            );
                            e.target.style.display = "none";
                          }}
                        />
                        {isEditing && (
                          <button
                            type="button"
                            onClick={() => removeGalleryAt(i)}
                            className="absolute top-1 right-1 hidden group-hover:flex items-center justify-center w-6 h-6 rounded-full bg-background/80 border border-border"
                            aria-label="Remove image"
                            title="Remove image"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Meta Settings</CardTitle>
            <CardDescription>Additional event configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status">Event Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, status: value }))
                }
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                  <SelectItem value="PUBLISHED">Published</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="upcoming"
                checked={formData.upcoming}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, upcoming: checked }))
                }
                disabled={!isEditing}
              />
              <Label htmlFor="upcoming">Mark as upcoming event</Label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
