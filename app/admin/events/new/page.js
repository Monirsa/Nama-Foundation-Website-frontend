"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, X } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";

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

export default function NewEventPage() {
  const router = useRouter();
  const { toast } = useToast();
  const currentStatus = "DRAFT";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    short_description: "",
    start_date: "",
    end_date: "",
    location: "",
    status: "draft",
  });

  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  // File handling
  const [featuredImage, setFeaturedImage] = useState(null);
  const [featuredImagePreview, setFeaturedImagePreview] = useState("");
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);

  // Initialize token when component mounts
  useEffect(() => {
    const token = authService.getStoredToken();
    if (token) {
      apiClient.setToken(token);
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    if (!formData.start_date) newErrors.start_date = "Start date is required";
    if (!formData.end_date) newErrors.end_date = "End date is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";

    // Validate that end date is after start date
    if (formData.start_date && formData.end_date) {
      const startDate = new Date(formData.start_date);
      const endDate = new Date(formData.end_date);
      if (endDate <= startDate) {
        newErrors.end_date = "End date must be after start date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFeaturedImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFeaturedImage(file);
      setFeaturedImagePreview(URL.createObjectURL(file));
    }
  };

  const handleGalleryImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setGalleryImages(files);
      setGalleryPreviews(files.map((file) => URL.createObjectURL(file)));
    }
  };

  const removeGalleryAt = (idx) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== idx));
    setGalleryPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  // ---------- upload helpers ----------
  const uploadCover = async () => {
    if (!featuredImage) return null;
    // Image will be uploaded as part of FormData
    return null;
  };

  const uploadGalleryImages = async (eventId) => {
    if (!eventId || galleryImages.length === 0) {
      return { ok: true };
    }

    // Upload gallery images via API
    try {
      const galleryFormData = new FormData();
      galleryImages.forEach((file) => {
        galleryFormData.append("gallery_images[]", file);
      });

      await apiClient.postFormData(
        `/admin/events/${eventId}/gallery`,
        galleryFormData
      );

      setGalleryImages([]);
      setGalleryPreviews([]);

      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message };
    }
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
      // Create FormData for the request
      const formDataToSend = new FormData();

      // Add text fields
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("short_description", formData.short_description);

      // Format dates properly for backend
      const startDate = formData.start_date
        ? new Date(formData.start_date).toISOString()
        : "";
      const endDate = formData.end_date
        ? new Date(formData.end_date).toISOString()
        : "";

      // Add date fields to FormData
      if (startDate) formDataToSend.append("start_date", startDate);
      if (endDate) formDataToSend.append("end_date", endDate);
      if (formData.location)
        formDataToSend.append("location", formData.location);
      if (formData.eventType)
        formDataToSend.append("eventType", formData.eventType);
      if (formData.topics) formDataToSend.append("topics", formData.topics);
      formDataToSend.append("status", "DRAFT");

      // Add featured image if available
      if (featuredImage) {
        formDataToSend.append("featured_image", featuredImage);
      }

      // Create the event via API
      const response = await apiClient.postFormData(
        "/admin/events",
        formDataToSend
      );
      const created = response?.data || response;

      const hadGallery = galleryImages.length > 0;
      const galleryCount = galleryImages.length;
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

      // Upload gallery images if any
      if (created?.id && galleryFiles.length > 0) {
        const galleryResult = await uploadGalleryImages(created.id);
        if (!galleryResult.ok) {
          toast({
            title: "Gallery upload failed",
            description:
              galleryResult.message || "Images could not be uploaded.",
            variant: "destructive",
          });
        } else {
          gallerySuccessNote = `${galleryFiles.length} gallery image${
            galleryFiles.length === 1 ? "" : "s"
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
      const topicsValue = formData.topics
        ? Array.isArray(formData.topics)
          ? formData.topics.join(",")
          : formData.topics
        : "";

      // Format dates properly for backend
      const startDate = formData.start_date
        ? new Date(formData.start_date).toISOString()
        : "";
      const endDate = formData.end_date
        ? new Date(formData.end_date).toISOString()
        : "";

      // Create FormData for the request
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      if (formData.short_description)
        formDataToSend.append("short_description", formData.short_description);
      if (startDate) formDataToSend.append("start_date", startDate);
      if (endDate) formDataToSend.append("end_date", endDate);
      if (formData.location)
        formDataToSend.append("location", formData.location);
      if (formData.eventType)
        formDataToSend.append("eventType", formData.eventType);
      if (topicsValue) formDataToSend.append("topics", topicsValue);
      formDataToSend.append("status", "PUBLISHED");

      // Add featured image if available
      if (featuredImage) {
        formDataToSend.append("featured_image", featuredImage);
      }

      // Create the event via API
      const response = await apiClient.postFormData(
        "/admin/events",
        formDataToSend
      );
      const created = response?.data || response;

      const hadGallery = galleryImages.length > 0;
      const galleryCount = galleryImages.length;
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
          "Failed to create event. " + (err?.message || "Please try again."),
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
          <Button onClick={handleSave} disabled={uploading}>
            <Save className="mr-2 h-4 w-4" />
            {uploading ? "Saving..." : "Save"}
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
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                placeholder="Enter event title"
              />
              {errors.title && (
                <p className="text-sm text-destructive">{errors.title}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="short_description">Short Description</Label>
              <Textarea
                id="short_description"
                value={formData.short_description}
                onChange={(e) =>
                  handleInputChange("short_description", e.target.value)
                }
                placeholder="Brief description for listings"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <EventDescriptionEditor
                value={formData.description}
                onChange={(html) => handleInputChange("description", html)}
              />
              {errors.description && (
                <p className="text-sm text-destructive">{errors.description}</p>
              )}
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
                <Label htmlFor="start_date">Start Date *</Label>
                <Input
                  id="start_date"
                  type="datetime-local"
                  value={formData.start_date}
                  onChange={(e) =>
                    handleInputChange("start_date", e.target.value)
                  }
                />
                {errors.start_date && (
                  <p className="text-sm text-destructive">
                    {errors.start_date}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="end_date">End Date *</Label>
                <Input
                  id="end_date"
                  type="datetime-local"
                  value={formData.end_date}
                  onChange={(e) =>
                    handleInputChange("end_date", e.target.value)
                  }
                />
                {errors.end_date && (
                  <p className="text-sm text-destructive">{errors.end_date}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                placeholder="Event location or 'Online'"
              />
              {errors.location && (
                <p className="text-sm text-destructive">{errors.location}</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Images</CardTitle>
            <CardDescription>
              Upload a cover image and gallery images
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Featured Image */}
            <div className="space-y-2">
              <Label>Featured Image</Label>
              <div className="flex items-start gap-4">
                <div className="w-48 h-28 rounded-lg overflow-hidden bg-muted border border-border">
                  {featuredImagePreview ? (
                    <img
                      src={featuredImagePreview}
                      alt="Featured image preview"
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
                    onChange={handleFeaturedImageChange}
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Recommended 1200×630 (JPG/PNG). Max ~5–10MB depending on
                    your server limits.
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery Images */}
            <div className="space-y-2">
              <Label>Gallery Images (optional)</Label>
              <Input
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryImagesChange}
              />
              {galleryPreviews.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-3">
                  {galleryPreviews.map((src, i) => (
                    <div key={i} className="relative group">
                      <img
                        src={src}
                        alt={`Gallery ${i + 1}`}
                        className="w-full h-28 object-cover rounded-lg border border-border"
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(i)}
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
            <CardTitle>Status</CardTitle>
            <CardDescription>Set the event status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status">Event Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleInputChange("status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
