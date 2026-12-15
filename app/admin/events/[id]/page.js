"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  X,
  Calendar,
  MapPin,
  ImageIcon,
  Upload,
  GalleryHorizontal,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Pencil,
  Send,
} from "lucide-react";

import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { StatusBadge } from "@/components/ui/status-badge";
import { toast as sonnerToast } from "sonner";
import dynamic from "next/dynamic";

const EventDescriptionEditor = dynamic(
  () => import("../../component/EventDescriptionEditor"),
  { ssr: false }
);

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_BACK_END || "https://api.namafoundation.org").replace(
    /\/api\/v\d+\/?$/,
    ""
  ); // file URLs use the server root, not /api/v1

const getImageUrl = (path) => {
  if (!path) return "";

  if (typeof path !== "string") return "";

  const trimmedPath = path.trim();

  if (!trimmedPath) return "";

  if (
    trimmedPath.startsWith("blob:") ||
    trimmedPath.startsWith("data:") ||
    trimmedPath.startsWith("http://") ||
    trimmedPath.startsWith("https://")
  ) {
    return trimmedPath;
  }

  const cleanPath = trimmedPath.replace(/^\/+/, "");

  if (cleanPath.startsWith("storage/")) {
    return `${API_BASE_URL}/${cleanPath}`;
  }

  return `${API_BASE_URL}/storage/${cleanPath}`;
};

export default function EditEventPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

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
    upcoming: false,
  });

  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [featuredImage, setFeaturedImage] = useState(null);
  const [featuredImagePreview, setFeaturedImagePreview] = useState("");
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);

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
        const eventData = response?.data?.data || response?.data || response;

        if (!eventData) {
          sonnerToast.error("Error", {
            description: "Event not found",
          });

          router.push("/admin/events");
          return;
        }

        setEvent(eventData);

        const validStatuses = ["draft", "published", "cancelled"];
        let normalizedStatus = "draft";

        if (eventData?.status) {
          const lowerStatus = eventData.status.toLowerCase().trim();
          normalizedStatus = validStatuses.includes(lowerStatus)
            ? lowerStatus
            : "draft";
        }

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
          upcoming: Boolean(eventData?.upcoming),
        };

        setFormData(newFormData);

        const featuredImageUrl = getImageUrl(
          eventData?.featured_image_url ||
            eventData?.featured_image ||
            eventData?.imageUrl ||
            eventData?.coverImageUrl ||
            ""
        );

        setFeaturedImagePreview(featuredImageUrl || "");

        const galleries =
          eventData?.galleries ||
          eventData?.gallery ||
          eventData?.gallery_images ||
          [];

        const galleryUrls = Array.isArray(galleries)
          ? galleries.map((img) => {
              return getImageUrl(
                img?.image_url ||
                  img?.image_path ||
                  img?.image ||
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
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleStatusChange = (value) => {
    handleInputChange("status", value);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.start_date) {
      newErrors.start_date = "Start date is required";
    }

    if (!formData.end_date) {
      newErrors.end_date = "End date is required";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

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

  const handleFeaturedImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setFeaturedImage(file);
      setFeaturedImagePreview(URL.createObjectURL(file));
    }
  };

  const handleGalleryImagesChange = (event) => {
    const files = Array.from(event.target.files || []);

    if (files.length > 0) {
      setGalleryImages(files);
      setGalleryPreviews(files.map((file) => URL.createObjectURL(file)));
    }
  };

  const removeGalleryImage = (index) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
    setGalleryPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const buildEventFormData = (statusValue) => {
    const formDataToSend = new FormData();

    formDataToSend.append("title", formData.title ?? "");
    formDataToSend.append("description", formData.description ?? "");

    // Important fix:
    // Always send short_description, even if empty.
    // This allows deleting the old short description from the database.
    formDataToSend.append(
      "short_description",
      formData.short_description ?? ""
    );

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

    formDataToSend.append("start_date", startDate);
    formDataToSend.append("end_date", endDate);
    formDataToSend.append("location", formData.location ?? "");
    formDataToSend.append("status", statusValue);
    formDataToSend.append("upcoming", formData.upcoming ? "1" : "0");

    if (featuredImage) {
      formDataToSend.append("featured_image", featuredImage);
    }

    formDataToSend.append("_method", "PUT");

    return formDataToSend;
  };

  const uploadGalleryImages = async () => {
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
          console.error("Failed to upload gallery image:", galleryError);
        }
      }
    }

    setGalleryImages([]);

    return newGalleryCount;
  };

  const refreshEventGallery = async () => {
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
            return getImageUrl(
              img?.image_url ||
                img?.image_path ||
                img?.image ||
                img?.imageUrl ||
                img?.url ||
                (typeof img === "string" ? img : "")
            );
          })
        : [];

      setGalleryPreviews(galleryUrls.filter((url) => url));
    }
  };

  const getUpdatedEventFromResponse = (response) => {
    let updatedEvent = null;

    if (response?.data) {
      updatedEvent = Array.isArray(response.data)
        ? response.data[0]
        : response.data;
    } else if (response?.id || response?.title) {
      updatedEvent = response;
    }

    return updatedEvent;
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
      const statusValue = (formData.status || "draft").toLowerCase();
      const formDataToSend = buildEventFormData(statusValue);

      const response = await apiClient.postFormData(
        `/admin/events/${id}`,
        formDataToSend
      );

      if (response?.success === false) {
        const errorMsg = response?.message || response?.error || "Update failed";
        throw new Error(errorMsg);
      }

      const updatedEvent = getUpdatedEventFromResponse(response);

      if (!updatedEvent || (!updatedEvent.id && !updatedEvent.title)) {
        if (response?.message) {
          throw new Error(response.message);
        }

        if (response?.errors) {
          const errorMessages = Object.values(response.errors).flat().join(", ");
          throw new Error(`Validation failed: ${errorMessages}`);
        }

        throw new Error("Invalid response from server - event data not found");
      }

      setEvent(updatedEvent);

      const updatedFeaturedImageUrl = getImageUrl(
        updatedEvent?.featured_image_url ||
          updatedEvent?.featured_image ||
          updatedEvent?.imageUrl ||
          updatedEvent?.coverImageUrl ||
          ""
      );

      if (updatedFeaturedImageUrl && !featuredImage) {
        setFeaturedImagePreview(updatedFeaturedImageUrl);
      }

      const newGalleryCount = await uploadGalleryImages();

      sonnerToast.success("Event updated", {
        description:
          newGalleryCount > 0
            ? `Event updated successfully with ${newGalleryCount} new gallery image${
                newGalleryCount === 1 ? "" : "s"
              }.`
            : "Your changes have been saved.",
      });

      await refreshEventGallery();

      router.push("/admin/events");
    } catch (err) {
      let errorMessage = "An unknown error occurred";

      if (err?.message) {
        errorMessage = err.message;
      } else if (typeof err === "string") {
        errorMessage = err;
      } else if (err?.response) {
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
      const formDataToSend = buildEventFormData("published");

      const response = await apiClient.postFormData(
        `/admin/events/${id}`,
        formDataToSend
      );

      if (response?.success === false) {
        const errorMsg =
          response?.message || response?.error || "Publish failed";
        throw new Error(errorMsg);
      }

      const updatedEvent = getUpdatedEventFromResponse(response);

      if (!updatedEvent || (!updatedEvent.id && !updatedEvent.title)) {
        if (response?.message) {
          throw new Error(response.message);
        }

        if (response?.errors) {
          const errorMessages = Object.values(response.errors).flat().join(", ");
          throw new Error(`Validation failed: ${errorMessages}`);
        }

        throw new Error("Invalid response from server - event data not found");
      }

      setEvent(updatedEvent);

      const updatedFeaturedImageUrl = getImageUrl(
        updatedEvent?.featured_image_url ||
          updatedEvent?.featured_image ||
          updatedEvent?.imageUrl ||
          updatedEvent?.coverImageUrl ||
          ""
      );

      if (updatedFeaturedImageUrl && !featuredImage) {
        setFeaturedImagePreview(updatedFeaturedImageUrl);
      }

      const newGalleryCount = await uploadGalleryImages();

      sonnerToast.success("Success", {
        description:
          newGalleryCount > 0
            ? `Event published successfully with ${newGalleryCount} new gallery image${
                newGalleryCount === 1 ? "" : "s"
              }.`
            : "Event published successfully and is now live.",
      });

      await refreshEventGallery();

      router.push("/admin/events");
    } catch (err) {
      let errorMessage = "An unknown error occurred";

      if (err?.message) {
        errorMessage = err.message;
      } else if (typeof err === "string") {
        errorMessage = err;
      } else if (err?.response) {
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

  const formatDateTime = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    return isNaN(date.getTime())
      ? "—"
      : date.toLocaleString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        });
  };

  if (loading) {
    return <div className="admin-loading-state">Loading event data...</div>;
  }

  if (!event) {
    return (
      <div className="admin-empty-state">
        <div className="admin-empty-icon">
          <AlertCircle className="h-8 w-8" />
        </div>

        <h3>Event not found</h3>
        <p>The event may have been deleted or is unavailable.</p>

        <Button onClick={() => router.push("/admin/events")} className="mt-5">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Events
        </Button>
      </div>
    );
  }

  return (
    <div className="admin-form-page">
      <section className="admin-detail-hero">
        <div className="admin-detail-hero-top">
          <Button
            variant="secondary"
            asChild
            className="admin-detail-back-btn"
          >
            <Link href="/admin/events">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Events
            </Link>
          </Button>

          <StatusBadge status={event.status || formData.status} />
        </div>

        <div className="admin-detail-hero-content">
          <div className="admin-detail-profile">
            <div className="admin-detail-avatar">
              <Calendar className="h-9 w-9" />
            </div>

            <div>
              <div className="admin-eyebrow">
                <FileText className="h-4 w-4" />
                Event Editor
              </div>

              <h1 className="admin-page-title">Edit Event</h1>

              <p className="admin-page-subtitle">
                Update event details, schedule, status, featured image, and
                gallery images.
              </p>
            </div>
          </div>

          <div className="admin-detail-actions">
            {!isEditing ? (
              <Button
                onClick={() => setIsEditing(true)}
                className="admin-hero-button"
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit Event
              </Button>
            ) : (
              <>
                <Button
                  variant="secondary"
                  onClick={() => setIsEditing(false)}
                  disabled={uploading}
                  className="admin-hero-secondary-button"
                >
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>

                <Button
                  variant="secondary"
                  onClick={handleSave}
                  disabled={uploading}
                  className="admin-hero-secondary-button"
                >
                  <Save className="mr-2 h-4 w-4" />
                  Save
                </Button>

                <Button
                  onClick={handlePublish}
                  disabled={uploading}
                  className="admin-hero-button"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Publish
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="admin-detail-summary-grid">
        <div className="admin-detail-summary-card">
          <Calendar className="h-5 w-5" />
          <span>Start Date</span>
          <strong>{formatDateTime(formData.start_date)}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <Clock className="h-5 w-5" />
          <span>End Date</span>
          <strong>{formatDateTime(formData.end_date)}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <MapPin className="h-5 w-5" />
          <span>Location</span>
          <strong>{formData.location || "—"}</strong>
        </div>

        <div className="admin-detail-summary-card">
          <CheckCircle2 className="h-5 w-5" />
          <span>Status</span>
          <strong>{formData.status || "draft"}</strong>
        </div>
      </section>

      <div className="admin-form-grid">
        <section className="admin-form-card admin-form-card-main">
          <div className="admin-form-card-header">
            <div className="admin-detail-card-icon">
              <FileText className="h-5 w-5" />
            </div>

            <div>
              <h2>Basic Information</h2>
              <p>Core details about your event.</p>
            </div>
          </div>

          <div className="admin-form-fields">
            <div className="admin-form-field full">
              <Label htmlFor="title">Title *</Label>

              {isEditing ? (
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(event) =>
                    handleInputChange("title", event.target.value)
                  }
                  placeholder="Enter event title"
                />
              ) : (
                <div className="admin-readonly-box">
                  {formData.title || "No title"}
                </div>
              )}

              {errors.title && (
                <p className="admin-form-error">{errors.title}</p>
              )}
            </div>

            <div className="admin-form-field full">
              <Label htmlFor="short_description">Short Description</Label>

              {isEditing ? (
                <Textarea
                  id="short_description"
                  value={formData.short_description}
                  onChange={(event) =>
                    handleInputChange("short_description", event.target.value)
                  }
                  placeholder="Brief description for listings"
                  rows={3}
                />
              ) : (
                <div className="admin-readonly-box">
                  {formData.short_description || "No short description"}
                </div>
              )}
            </div>

            <div className="admin-form-field full">
              <Label htmlFor="description">Description *</Label>

              {isEditing ? (
                <EventDescriptionEditor
                  value={formData.description}
                  onChange={(html) => handleInputChange("description", html)}
                />
              ) : (
                <div className="admin-readonly-box">
                  <div
                    className="admin-rich-content"
                    dangerouslySetInnerHTML={{
                      __html: formData.description || "<p>No description</p>",
                    }}
                  />
                </div>
              )}

              {errors.description && (
                <p className="admin-form-error">{errors.description}</p>
              )}
            </div>
          </div>
        </section>

        <aside className="admin-form-side">
          <section className="admin-form-card">
            <div className="admin-form-card-header">
              <div className="admin-detail-card-icon">
                <Calendar className="h-5 w-5" />
              </div>

              <div>
                <h2>Schedule</h2>
                <p>When and where the event takes place.</p>
              </div>
            </div>

            <div className="admin-form-fields single">
              <div className="admin-form-field full">
                <Label htmlFor="start_date">Start Date *</Label>

                {isEditing ? (
                  <Input
                    id="start_date"
                    type="datetime-local"
                    value={formData.start_date}
                    onChange={(event) =>
                      handleInputChange("start_date", event.target.value)
                    }
                  />
                ) : (
                  <div className="admin-readonly-box">
                    {formatDateTime(formData.start_date)}
                  </div>
                )}

                {errors.start_date && (
                  <p className="admin-form-error">{errors.start_date}</p>
                )}
              </div>

              <div className="admin-form-field full">
                <Label htmlFor="end_date">End Date *</Label>

                {isEditing ? (
                  <Input
                    id="end_date"
                    type="datetime-local"
                    value={formData.end_date}
                    onChange={(event) =>
                      handleInputChange("end_date", event.target.value)
                    }
                  />
                ) : (
                  <div className="admin-readonly-box">
                    {formatDateTime(formData.end_date)}
                  </div>
                )}

                {errors.end_date && (
                  <p className="admin-form-error">{errors.end_date}</p>
                )}
              </div>

              <div className="admin-form-field full">
                <Label htmlFor="location">Location *</Label>

                {isEditing ? (
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(event) =>
                      handleInputChange("location", event.target.value)
                    }
                    placeholder="Event location or Online"
                  />
                ) : (
                  <div className="admin-readonly-box">
                    {formData.location || "No location"}
                  </div>
                )}

                {errors.location && (
                  <p className="admin-form-error">{errors.location}</p>
                )}
              </div>

              <div className="admin-form-field full">
                <Label htmlFor="status">Event Status</Label>

                {isEditing ? (
                  <Select
                    value={formData.status || "draft"}
                    onValueChange={handleStatusChange}
                  >
                    <SelectTrigger className="admin-form-select">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="admin-readonly-box">
                    {formData.status || "draft"}
                  </div>
                )}
              </div>

              <div className="admin-upcoming-box">
                <Switch
                  id="upcoming"
                  checked={formData.upcoming}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({
                      ...prev,
                      upcoming: checked,
                    }))
                  }
                  disabled={!isEditing}
                />

                <Label htmlFor="upcoming">Mark as upcoming event</Label>
              </div>
            </div>
          </section>
        </aside>
      </div>

      <div className="admin-form-grid">
        <section className="admin-form-card">
          <div className="admin-form-card-header">
            <div className="admin-detail-card-icon">
              <ImageIcon className="h-5 w-5" />
            </div>

            <div>
              <h2>Featured Image</h2>
              <p>Upload or preview the main event cover image.</p>
            </div>
          </div>

          <div className="admin-event-image-preview">
            {featuredImagePreview ? (
              <img
                src={featuredImagePreview}
                alt="Featured image preview"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div>
                <ImageIcon className="h-8 w-8" />
                <span>No image</span>
              </div>
            )}
          </div>

          {isEditing ? (
            <>
              <label className="admin-upload-box mt-4" htmlFor="featured_image">
                <Upload className="h-6 w-6" />
                <strong>Choose featured image</strong>
                <span>Recommended 1200×630, JPG or PNG</span>
              </label>

              <Input
                id="featured_image"
                type="file"
                accept="image/*"
                onChange={handleFeaturedImageChange}
                className="admin-hidden-file"
              />
            </>
          ) : (
            <p className="admin-form-help mt-3">
              {featuredImagePreview
                ? "Featured image is set."
                : "No featured image."}
            </p>
          )}
        </section>

        <section className="admin-form-card">
          <div className="admin-form-card-header">
            <div className="admin-detail-card-icon">
              <GalleryHorizontal className="h-5 w-5" />
            </div>

            <div>
              <h2>Gallery Images</h2>
              <p>Add optional gallery images for this event.</p>
            </div>
          </div>

          {isEditing && (
            <>
              <label className="admin-upload-box" htmlFor="gallery_images">
                <Upload className="h-6 w-6" />
                <strong>Choose gallery images</strong>
                <span>You can upload multiple images</span>
              </label>

              <Input
                id="gallery_images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryImagesChange}
                className="admin-hidden-file"
              />
            </>
          )}

          {galleryPreviews.length > 0 ? (
            <div className="admin-gallery-grid">
              {galleryPreviews.map((src, index) => (
                <div key={index} className="admin-gallery-item">
                  <img
                    src={src}
                    alt={`Gallery ${index + 1}`}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(index)}
                      aria-label="Remove image"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="admin-gallery-empty">
              <GalleryHorizontal className="h-8 w-8" />
              <span>No gallery images</span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}