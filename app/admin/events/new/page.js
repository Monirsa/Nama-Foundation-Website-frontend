"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
  Send,
  PlusCircle,
} from "lucide-react";

import { apiClient } from "@/lib/api-client";
import { authService } from "@/services/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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

  const removeGalleryAt = (index) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
    setGalleryPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const buildEventFormData = (statusValue) => {
    const formDataToSend = new FormData();

    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("short_description", formData.short_description);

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

    if (startDate) {
      formDataToSend.append("start_date", startDate);
    }

    if (endDate) {
      formDataToSend.append("end_date", endDate);
    }

    if (formData.location) {
      formDataToSend.append("location", formData.location);
    }

    formDataToSend.append("status", statusValue);

    if (featuredImage) {
      formDataToSend.append("featured_image", featuredImage);
    }

    if (galleryImages.length > 0) {
      galleryImages.forEach((file, index) => {
        formDataToSend.append(`galleries[${index}][image]`, file);
      });
    }

    return formDataToSend;
  };

  const submitEvent = async (statusValue) => {
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form.",
        variant: "destructive",
      });

      return;
    }

    setUploading(true);

    try {
      const formDataToSend = buildEventFormData(statusValue);

      await apiClient.postFormData("/admin/events", formDataToSend);

      const galleryCount = galleryImages.length;

      setGalleryImages([]);
      setGalleryPreviews([]);

      toast({
        title: statusValue === "published" ? "Event published" : "Event saved",
        description:
          galleryCount > 0
            ? `Event created successfully with ${galleryCount} gallery image${
                galleryCount === 1 ? "" : "s"
              }.`
            : "Event created successfully.",
      });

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

          <StatusBadge status={formData.status || "draft"} />
        </div>

        <div className="admin-detail-hero-content">
          <div className="admin-detail-profile">
            <div className="admin-detail-avatar">
              <PlusCircle className="h-9 w-9" />
            </div>

            <div>
              <div className="admin-eyebrow">
                <Calendar className="h-4 w-4" />
                Event Creator
              </div>

              <h1 className="admin-page-title">Create Event</h1>

              <p className="admin-page-subtitle">
                Add a new NAMA Foundation event, set its schedule, upload a
                featured image, and attach gallery images.
              </p>
            </div>
          </div>

          <div className="admin-detail-actions">
            <Button
              variant="secondary"
              onClick={() => submitEvent("draft")}
              disabled={uploading}
              className="admin-hero-secondary-button"
            >
              <Save className="mr-2 h-4 w-4" />
              {uploading ? "Saving..." : "Save Draft"}
            </Button>

            <Button
              onClick={() => submitEvent("published")}
              disabled={uploading}
              className="admin-hero-button"
            >
              <Send className="mr-2 h-4 w-4" />
              {uploading ? "Publishing..." : "Publish"}
            </Button>
          </div>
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

              <Input
                id="title"
                value={formData.title}
                onChange={(event) =>
                  handleInputChange("title", event.target.value)
                }
                placeholder="Enter event title"
              />

              {errors.title && (
                <p className="admin-form-error">{errors.title}</p>
              )}
            </div>

            <div className="admin-form-field full">
              <Label htmlFor="short_description">Short Description</Label>

              <Textarea
                id="short_description"
                value={formData.short_description}
                onChange={(event) =>
                  handleInputChange("short_description", event.target.value)
                }
                placeholder="Brief description for listings"
                rows={3}
              />
            </div>

            <div className="admin-form-field full">
              <Label htmlFor="description">Description *</Label>

              <EventDescriptionEditor
                value={formData.description}
                onChange={(html) => handleInputChange("description", html)}
              />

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

                <div className="admin-form-input-icon">
                  <Calendar className="h-4 w-4" />
                  <Input
                    id="start_date"
                    type="datetime-local"
                    value={formData.start_date}
                    onChange={(event) =>
                      handleInputChange("start_date", event.target.value)
                    }
                  />
                </div>

                {errors.start_date && (
                  <p className="admin-form-error">{errors.start_date}</p>
                )}
              </div>

              <div className="admin-form-field full">
                <Label htmlFor="end_date">End Date *</Label>

                <div className="admin-form-input-icon">
                  <Calendar className="h-4 w-4" />
                  <Input
                    id="end_date"
                    type="datetime-local"
                    value={formData.end_date}
                    onChange={(event) =>
                      handleInputChange("end_date", event.target.value)
                    }
                  />
                </div>

                {errors.end_date && (
                  <p className="admin-form-error">{errors.end_date}</p>
                )}
              </div>

              <div className="admin-form-field full">
                <Label htmlFor="location">Location *</Label>

                <div className="admin-form-input-icon">
                  <MapPin className="h-4 w-4" />
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(event) =>
                      handleInputChange("location", event.target.value)
                    }
                    placeholder="Event location or Online"
                  />
                </div>

                {errors.location && (
                  <p className="admin-form-error">{errors.location}</p>
                )}
              </div>

              <div className="admin-form-field full">
                <Label htmlFor="status">Event Status</Label>

                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    handleInputChange("status", value)
                  }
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
              <p>Upload the main event cover image.</p>
            </div>
          </div>

          <div className="admin-event-image-preview">
            {featuredImagePreview ? (
              <img src={featuredImagePreview} alt="Featured image preview" />
            ) : (
              <div>
                <ImageIcon className="h-8 w-8" />
                <span>No image selected</span>
              </div>
            )}
          </div>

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

          {galleryPreviews.length > 0 ? (
            <div className="admin-gallery-grid">
              {galleryPreviews.map((src, index) => (
                <div key={index} className="admin-gallery-item">
                  <img src={src} alt={`Gallery ${index + 1}`} />

                  <button
                    type="button"
                    onClick={() => removeGalleryAt(index)}
                    aria-label="Remove image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="admin-gallery-empty">
              <GalleryHorizontal className="h-8 w-8" />
              <span>No gallery images selected</span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}