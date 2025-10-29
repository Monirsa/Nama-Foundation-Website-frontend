"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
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
  const [isEditing, setIsEditing] = useState(false);

  // File handling
  const [featuredImage, setFeaturedImage] = useState(null);
  const [featuredImagePreview, setFeaturedImagePreview] = useState("");
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);

  // Initialize token when component mounts
  useEffect(() => {
    const token = authService.getStoredToken();
    if (token) {
      console.log("Token found in edit event page:", token);
      apiClient.setToken(token);
    } else {
      console.log("No token found, redirecting to login");
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    if (!id) return;

    const fetchEvent = async () => {
      try {
        console.log("Fetching event with ID:", id);
        const response = await apiClient.get(`/admin/events/${id}`);
        console.log("Event response:", response);

        // Handle different response structures
        const foundEvent = response.data || response;
        setEvent(foundEvent);

        // Map the API response to our form data
        const newFormData = {
          title: foundEvent.title || "",
          description: foundEvent.description || "",
          short_description: foundEvent.short_description || "",
          start_date: foundEvent.start_date
            ? new Date(foundEvent.start_date).toISOString().slice(0, 16)
            : "",
          end_date: foundEvent.end_date
            ? new Date(foundEvent.end_date).toISOString().slice(0, 16)
            : "",
          location: foundEvent.location || "",
          status: foundEvent.status || "draft",
        };
        setFormData(newFormData);
        console.log("Mapped form data:", newFormData);

        // Set image previews from existing URLs
        if (foundEvent.featured_image_url) {
          setFeaturedImagePreview(foundEvent.featured_image_url);
          console.log(
            "Set featured image preview:",
            foundEvent.featured_image_url
          );
        } else {
          console.log("No featured image URL found");
        }

        const galleryUrls = Array.isArray(foundEvent.galleries)
          ? foundEvent.galleries.map((img) => img.image_url)
          : [];
        setGalleryPreviews(galleryUrls);
        console.log("Setting gallery previews:", galleryUrls);
        console.log("Gallery count:", galleryUrls.length);
      } catch (error) {
        console.error("Error fetching event:", error);
        sonnerToast.error("Error", {
          description: `Failed to fetch event: ${error.message}`,
        });
        router.push("/admin/events");
      }
    };

    fetchEvent();
  }, [id, router]);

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

  const removeGalleryImage = (index) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
    setGalleryPreviews((prev) => prev.filter((_, i) => i !== index));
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

        const galleryData = await apiClient.postFormData(
          `/events/${id}/manage_gallery/`,
          fd
        );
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

      console.log("Original dates:", {
        start_date: formData.start_date,
        end_date: formData.end_date,
      });
      console.log("Formatted dates:", {
        start_date: startDate,
        end_date: endDate,
      });

      formDataToSend.append("start_date", startDate);
      formDataToSend.append("end_date", endDate);
      formDataToSend.append("location", formData.location);
      formDataToSend.append("status", formData.status);

      // Add featured image if selected
      if (featuredImage) {
        formDataToSend.append("featured_image", featuredImage);
      }

      // Add gallery images
      galleryImages.forEach((file, index) => {
        formDataToSend.append(`galleries[${index}][image]`, file);
      });

      // Use the admin PUT endpoint
      const response = await apiClient.putFormData(
        `/admin/events/${id}`,
        formDataToSend
      );

      sonnerToast.success("Event updated", {
        description: "Your changes have been saved.",
      });

      setIsEditing(false);
      router.push("/admin/events");
    } catch (err) {
      console.error("Error updating event:", err);
      sonnerToast.error("Error", {
        description: `Failed to update event: ${err.message}`,
      });
    } finally {
      setUploading(false);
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

      await apiClient.patch(`/events/${id}`, updates);

      // Then publish the event using the dedicated publish endpoint
      await apiClient.post(`/events/${id}/publish/`);

      sonnerToast.success("Event published", {
        description: "The event has been published successfully.",
      });

      // Refresh event data to get updated gallery
      const updatedEvent = await apiClient.get(`/events/${id}/`);
      setEvent(updatedEvent);

      // Update gallery previews with fresh data
      if (updatedEvent.gallery && Array.isArray(updatedEvent.gallery)) {
        const newGalleryUrls = updatedEvent.gallery.map((img) => img.image_url);
        setGalleryPreviews(newGalleryUrls);
        setFormData((prev) => ({
          ...prev,
          galleryUrls: newGalleryUrls,
        }));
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
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              {isEditing ? (
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder="Enter event title"
                />
              ) : (
                <div className="p-3 bg-muted rounded-md">
                  <p className="text-sm font-medium">
                    {formData.title || "No title"}
                  </p>
                </div>
              )}
              {errors.title && (
                <p className="text-sm text-destructive">{errors.title}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="short_description">Short Description</Label>
              {isEditing ? (
                <Textarea
                  id="short_description"
                  value={formData.short_description}
                  onChange={(e) =>
                    handleInputChange("short_description", e.target.value)
                  }
                  placeholder="Brief description for listings"
                  rows={2}
                />
              ) : (
                <div className="p-3 bg-muted rounded-md">
                  <p className="text-sm">
                    {formData.short_description || "No short description"}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              {isEditing ? (
                <EventDescriptionEditor
                  value={formData.description}
                  onChange={(html) => handleInputChange("description", html)}
                />
              ) : (
                <div className="p-3 bg-muted rounded-md">
                  <div
                    className="prose max-w-none text-sm"
                    dangerouslySetInnerHTML={{
                      __html: formData.description || "<p>No description</p>",
                    }}
                  />
                </div>
              )}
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
                {isEditing ? (
                  <Input
                    id="start_date"
                    type="datetime-local"
                    value={formData.start_date}
                    onChange={(e) =>
                      handleInputChange("start_date", e.target.value)
                    }
                  />
                ) : (
                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm font-medium">
                      {formData.start_date
                        ? new Date(formData.start_date).toLocaleString()
                        : "No start date"}
                    </p>
                  </div>
                )}
                {errors.start_date && (
                  <p className="text-sm text-destructive">
                    {errors.start_date}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="end_date">End Date *</Label>
                {isEditing ? (
                  <Input
                    id="end_date"
                    type="datetime-local"
                    value={formData.end_date}
                    onChange={(e) =>
                      handleInputChange("end_date", e.target.value)
                    }
                  />
                ) : (
                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm font-medium">
                      {formData.end_date
                        ? new Date(formData.end_date).toLocaleString()
                        : "No end date"}
                    </p>
                  </div>
                )}
                {errors.end_date && (
                  <p className="text-sm text-destructive">{errors.end_date}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              {isEditing ? (
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) =>
                    handleInputChange("location", e.target.value)
                  }
                  placeholder="Event location or 'Online'"
                />
              ) : (
                <div className="p-3 bg-muted rounded-md">
                  <p className="text-sm font-medium">
                    {formData.location || "No location"}
                  </p>
                </div>
              )}
              {errors.location && (
                <p className="text-sm text-destructive">{errors.location}</p>
              )}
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
              {isEditing ? (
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
              ) : (
                <div className="p-3 bg-muted rounded-md">
                  <StatusBadge
                    status={formData.status?.toUpperCase() || "DRAFT"}
                  />
                </div>
              )}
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
                {isEditing ? (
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
                ) : (
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">
                      {featuredImagePreview
                        ? "Featured image is set"
                        : "No featured image"}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Gallery Images */}
            <div className="space-y-2">
              <Label>Gallery Images (optional)</Label>
              {isEditing ? (
                <>
                  <Input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryImagesChange}
                  />
                  <p className="text-xs text-muted-foreground">
                    You can add multiple images. Thumbnails will be generated on
                    the fly by the browser here; originals are uploaded on Save.
                  </p>
                </>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {galleryPreviews.length > 0
                      ? `${galleryPreviews.length} gallery image(s) uploaded`
                      : "No gallery images"}
                  </p>
                  {galleryPreviews.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {galleryPreviews.map((src, i) => (
                        <div key={i} className="relative group">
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
                        </div>
                      ))}
                    </div>
                  )}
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
