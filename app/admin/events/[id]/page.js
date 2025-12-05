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
  const [loading, setLoading] = useState(true);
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
      apiClient.setToken(token);
    } else {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    if (!id) return;

    const fetchEvent = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get(`/admin/events/${id}`);

        // Handle different response structures
        const eventData = response?.data?.data || response?.data || response;

        if (!eventData) {
          sonnerToast.error("Error", {
            description: "Event not found",
          });
          router.push("/admin/events");
          return;
        }

        setEvent(eventData);

        // Normalize status - convert to lowercase and handle null/undefined
        // Valid status values: draft, published, cancelled
        const validStatuses = ["draft", "published", "cancelled"];
        let normalizedStatus = "draft";

        if (eventData?.status) {
          const lowerStatus = eventData.status.toLowerCase().trim();
          normalizedStatus = validStatuses.includes(lowerStatus)
            ? lowerStatus
            : "draft";
        }

        // Map the API response to our form data
        // Handle different possible field names from API
        const newFormData = {
          title:
            eventData?.title ||
            eventData?.eventName ||
            eventData?.eventTitle ||
            "",
          description:
            eventData?.description ||
            eventData?.eventDetails ||
            eventData?.eventDescriptionHTML ||
            "",
          short_description:
            eventData?.short_description || eventData?.miniDescription || "",
          start_date: eventData?.start_date
            ? new Date(eventData.start_date).toISOString().slice(0, 16)
            : "",
          end_date: eventData?.end_date
            ? new Date(eventData.end_date).toISOString().slice(0, 16)
            : "",
          location: eventData?.location || "",
          status: normalizedStatus,
        };

        setFormData(newFormData);

        // Set image previews from existing URLs
        const featuredImageUrl =
          eventData?.featured_image_url ||
          eventData?.imageUrl ||
          eventData?.coverImageUrl ||
          "";
        if (featuredImageUrl) {
          setFeaturedImagePreview(featuredImageUrl);
        }

        // Handle gallery images - support different field names
        const galleries =
          eventData?.galleries ||
          eventData?.gallery ||
          eventData?.gallery_images ||
          [];
        const galleryUrls = Array.isArray(galleries)
          ? galleries.map((img) => {
              return (
                img?.image_url ||
                img?.imageUrl ||
                img?.url ||
                (typeof img === "string" ? img : "")
              );
            })
          : [];
        setGalleryPreviews(galleryUrls.filter((url) => url));
      } catch (error) {
        sonnerToast.error("Error", {
          description: `Failed to fetch event: ${error.message}`,
        });
        router.push("/admin/events");
      } finally {
        setLoading(false);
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

  const handleStatusChange = (value) => {
    handleInputChange("status", value);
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
      if (formData.short_description)
        formDataToSend.append("short_description", formData.short_description);

      // Format dates properly for backend (YYYY-MM-DD HH:MM:SS format)
      const startDate = formData.start_date
        ? new Date(formData.start_date)
            .toISOString()
            .slice(0, 19)
            .replace("T", " ")
        : "";
      const endDate = formData.end_date
        ? new Date(formData.end_date)
            .toISOString()
            .slice(0, 19)
            .replace("T", " ")
        : "";

      // Add date fields to FormData
      if (startDate) formDataToSend.append("start_date", startDate);
      if (endDate) formDataToSend.append("end_date", endDate);
      if (formData.location)
        formDataToSend.append("location", formData.location);

      // Use form status or default to "draft", ensure lowercase
      const statusValue = (formData.status || "draft").toLowerCase();
      formDataToSend.append("status", statusValue);

      // Add featured image if available
      if (featuredImage) {
        formDataToSend.append("featured_image", featuredImage);
      }

      // IMPORTANT: Do NOT add galleries here - they will replace ALL existing galleries
      // We'll upload new galleries separately after the update to preserve existing ones

      // Use POST with _method=PUT for Laravel form data updates
      formDataToSend.append("_method", "PUT");

      // Update the event via API (without galleries)
      const response = await apiClient.postFormData(
        `/admin/events/${id}`,
        formDataToSend
      );

      // Check if the response indicates success
      if (response?.success === false) {
        const errorMsg =
          response?.message || response?.error || "Update failed";
        throw new Error(errorMsg);
      }

      // Handle different response structures
      // Laravel typically returns: { data: {...} } or { success: true, data: {...} }
      let updatedEvent = null;
      if (response?.data) {
        updatedEvent = Array.isArray(response.data)
          ? response.data[0]
          : response.data;
      } else if (response?.id || response?.title) {
        updatedEvent = response;
      }

      // Verify we got a valid response with event data
      if (!updatedEvent || (!updatedEvent.id && !updatedEvent.title)) {
        // If we have a message, it might be an error response
        if (response?.message) {
          throw new Error(response.message);
        }
        // If response has errors object (Laravel validation errors)
        if (response?.errors) {
          const errorMessages = Object.values(response.errors)
            .flat()
            .join(", ");
          throw new Error(`Validation failed: ${errorMessages}`);
        }
        throw new Error("Invalid response from server - event data not found");
      }

      // Update local state with the response
      if (updatedEvent) {
        setEvent(updatedEvent);
      }

      // Upload new gallery images separately (preserves existing galleries)
      // Store count before clearing
      const newGalleryCount = galleryImages.length;
      if (galleryImages.length > 0) {
        for (const file of galleryImages) {
          try {
            const galleryFormData = new FormData();
            galleryFormData.append("image", file);

            await apiClient.postFormData(
              `/admin/events/${id}/galleries`,
              galleryFormData
            );
          } catch (galleryError) {
            // Log error but continue with other images
            console.error("Failed to upload gallery image:", galleryError);
          }
        }
      }

      // Clear new gallery images after successful upload
      setGalleryImages([]);

      const saveDescription =
        newGalleryCount > 0
          ? `Event updated successfully with ${newGalleryCount} new gallery image${
              newGalleryCount === 1 ? "" : "s"
            }.`
          : "Your changes have been saved.";

      sonnerToast.success("Event updated", {
        description: saveDescription,
      });

      // Refresh the event data to get updated gallery URLs
      const refreshResponse = await apiClient.get(`/admin/events/${id}`);
      const refreshedEvent =
        refreshResponse?.data?.data || refreshResponse?.data || refreshResponse;
      if (refreshedEvent) {
        const galleries =
          refreshedEvent?.galleries ||
          refreshedEvent?.gallery ||
          refreshedEvent?.gallery_images ||
          [];
        const galleryUrls = Array.isArray(galleries)
          ? galleries.map((img) => {
              return (
                img?.image_url ||
                img?.imageUrl ||
                img?.url ||
                (typeof img === "string" ? img : "")
              );
            })
          : [];
        setGalleryPreviews(galleryUrls.filter((url) => url));
      }

      router.push("/admin/events");
    } catch (err) {
      // Extract detailed error information
      let errorMessage = "An unknown error occurred";

      if (err?.message) {
        errorMessage = err.message;
      } else if (typeof err === "string") {
        errorMessage = err;
      } else if (err?.response) {
        // Try to parse error response
        try {
          const errorData =
            typeof err.response === "string"
              ? JSON.parse(err.response)
              : err.response;
          errorMessage =
            errorData?.message || errorData?.error || JSON.stringify(errorData);
        } catch {
          errorMessage = err.response;
        }
      }

      sonnerToast.error("Error", {
        description: `Failed to update event: ${errorMessage}`,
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

    setUploading(true);
    try {
      // Create FormData for the request
      const formDataToSend = new FormData();

      // Add text fields
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      if (formData.short_description)
        formDataToSend.append("short_description", formData.short_description);

      // Format dates properly for backend (YYYY-MM-DD HH:MM:SS format)
      const startDate = formData.start_date
        ? new Date(formData.start_date)
            .toISOString()
            .slice(0, 19)
            .replace("T", " ")
        : "";
      const endDate = formData.end_date
        ? new Date(formData.end_date)
            .toISOString()
            .slice(0, 19)
            .replace("T", " ")
        : "";

      // Add date fields to FormData
      if (startDate) formDataToSend.append("start_date", startDate);
      if (endDate) formDataToSend.append("end_date", endDate);
      if (formData.location)
        formDataToSend.append("location", formData.location);

      // Set status to published
      formDataToSend.append("status", "published");

      // Add featured image if available
      if (featuredImage) {
        formDataToSend.append("featured_image", featuredImage);
      }

      // IMPORTANT: Do NOT add galleries here - they will replace ALL existing galleries
      // We'll upload new galleries separately after the update to preserve existing ones

      // Use POST with _method=PUT for Laravel form data updates
      formDataToSend.append("_method", "PUT");

      // Update the event via API (without galleries)
      const response = await apiClient.postFormData(
        `/admin/events/${id}`,
        formDataToSend
      );

      // Check if the response indicates success
      if (response?.success === false) {
        const errorMsg =
          response?.message || response?.error || "Publish failed";
        throw new Error(errorMsg);
      }

      // Handle different response structures
      // Laravel typically returns: { data: {...} } or { success: true, data: {...} }
      let updatedEvent = null;
      if (response?.data) {
        updatedEvent = Array.isArray(response.data)
          ? response.data[0]
          : response.data;
      } else if (response?.id || response?.title) {
        updatedEvent = response;
      }

      // Verify we got a valid response with event data
      if (!updatedEvent || (!updatedEvent.id && !updatedEvent.title)) {
        // If we have a message, it might be an error response
        if (response?.message) {
          throw new Error(response.message);
        }
        // If response has errors object (Laravel validation errors)
        if (response?.errors) {
          const errorMessages = Object.values(response.errors)
            .flat()
            .join(", ");
          throw new Error(`Validation failed: ${errorMessages}`);
        }
        throw new Error("Invalid response from server - event data not found");
      }

      // Update local state with the response
      if (updatedEvent) {
        setEvent(updatedEvent);
      }

      // Upload new gallery images separately (preserves existing galleries)
      const newGalleryCount = galleryImages.length;
      if (galleryImages.length > 0) {
        for (const file of galleryImages) {
          try {
            const galleryFormData = new FormData();
            galleryFormData.append("image", file);

            await apiClient.postFormData(
              `/admin/events/${id}/galleries`,
              galleryFormData
            );
          } catch (galleryError) {
            // Log error but continue with other images
            console.error("Failed to upload gallery image:", galleryError);
          }
        }
      }

      // Clear new gallery images after successful upload
      setGalleryImages([]);

      const publishDescription =
        newGalleryCount > 0
          ? `Event published successfully with ${newGalleryCount} new gallery image${
              newGalleryCount === 1 ? "" : "s"
            }.`
          : "Event published successfully and is now live.";

      sonnerToast.success("Success", {
        description: publishDescription,
      });

      // Refresh the event data to get updated gallery URLs
      const refreshResponse = await apiClient.get(`/admin/events/${id}`);
      const refreshedEvent =
        refreshResponse?.data?.data || refreshResponse?.data || refreshResponse;
      if (refreshedEvent) {
        const galleries =
          refreshedEvent?.galleries ||
          refreshedEvent?.gallery ||
          refreshedEvent?.gallery_images ||
          [];
        const galleryUrls = Array.isArray(galleries)
          ? galleries.map((img) => {
              return (
                img?.image_url ||
                img?.imageUrl ||
                img?.url ||
                (typeof img === "string" ? img : "")
              );
            })
          : [];
        setGalleryPreviews(galleryUrls.filter((url) => url));
      }

      router.push("/admin/events");
    } catch (err) {
      // Extract detailed error information
      let errorMessage = "An unknown error occurred";

      if (err?.message) {
        errorMessage = err.message;
      } else if (typeof err === "string") {
        errorMessage = err;
      } else if (err?.response) {
        // Try to parse error response
        try {
          const errorData =
            typeof err.response === "string"
              ? JSON.parse(err.response)
              : err.response;
          errorMessage =
            errorData?.message || errorData?.error || JSON.stringify(errorData);
        } catch {
          errorMessage = err.response;
        }
      }

      sonnerToast.error("Error", {
        description: `Failed to publish event: ${errorMessage}`,
      });
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">Loading event data...</div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="p-6">
        <div className="text-center">Event not found</div>
      </div>
    );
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
              <Select
                value={formData.status || "draft"}
                onValueChange={(value) => handleStatusChange(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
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
          <CardContent className="space-y-4 pt-6">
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
