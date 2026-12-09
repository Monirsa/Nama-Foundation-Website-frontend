"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Loader2,
  Save,
  Send,
  BookOpen,
  FileText,
  ImageIcon,
  Calendar,
  Tag,
  Type,
  AlignLeft,
  Upload,
  FileUp,
  ListOrdered,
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

import { useToast } from "@/hooks/use-toast";

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

const DEFAULT_FORM = {
  title: "",
  description: "",
  publication_date: "",
  category: "research",
  resource_type: "nama_insight",
  sort_order: 0,
  content: "",
  excerpt: "",
  status: "draft",
};

export default function NewJournalPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const token = authService.getStoredToken();

    if (token) {
      apiClient.setToken(token);
    } else {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    return () => {
      if (coverPreview) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverPreview]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCoverChange = (event) => {
    const file = event.target.files?.[0] || null;

    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Cover image must be less than 20MB.",
        variant: "destructive",
      });

      return;
    }

    if (coverPreview) {
      URL.revokeObjectURL(coverPreview);
    }

    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handlePdfChange = (event) => {
    const file = event.target.files?.[0] || null;

    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "PDF file must be less than 50MB.",
        variant: "destructive",
      });

      return;
    }

    setPdfFile(file);
  };

  const submitJournal = async (statusOverride) => {
    if (submitting) return;

    const statusValue = statusOverride || formData.status || "draft";

    if (!["draft", "published"].includes(statusValue)) {
      toast({
        title: "Invalid status",
        description: "Status must be either draft or published.",
        variant: "destructive",
      });

      return;
    }

    if (!formData.resource_type.trim()) {
      toast({
        title: "Resource type required",
        description: "Please enter a resource type.",
        variant: "destructive",
      });

      return;
    }

    if (!formData.title.trim()) {
      toast({
        title: "Title required",
        description: "Please enter a title before submitting.",
        variant: "destructive",
      });

      return;
    }

    if (!formData.description.trim()) {
      toast({
        title: "Description required",
        description: "Please enter a description before submitting.",
        variant: "destructive",
      });

      return;
    }

    if (!pdfFile) {
      toast({
        title: "PDF required",
        description: "Upload the PDF to continue.",
        variant: "destructive",
      });

      return;
    }

    try {
      setSubmitting(true);

      const fd = new FormData();

      fd.append("title", formData.title.trim());
      fd.append("description", formData.description.trim());
      fd.append("resource_type", formData.resource_type.trim());
      fd.append("sort_order", String(Number(formData.sort_order) || 0));
      fd.append("status", statusValue);

      if (formData.publication_date) {
        fd.append("publication_date", formData.publication_date);
      }

      if (formData.category) {
        fd.append("category", formData.category.trim());
      }

      if (formData.content) {
        fd.append("content", formData.content.trim());
      }

      if (formData.excerpt) {
        fd.append("excerpt", formData.excerpt.trim());
      }

      if (coverFile) {
        fd.append("cover_image", coverFile);
      }

      fd.append("journal_pdf", pdfFile);

      await apiClient.postFormData("/admin/journals", fd);

      toast({
        title: "Resource created",
        description: "The resource has been saved successfully.",
      });

      router.push("/admin/journal");
    } catch (error) {
      toast({
        title: "Failed to create resource",
        description: error?.message || "Unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-form-page">
      <section className="admin-detail-hero">
        <div className="admin-detail-hero-top">
          <Button variant="secondary" asChild className="admin-detail-back-btn">
            <Link href="/admin/journal">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to resources
            </Link>
          </Button>

          <div className="admin-form-status-pill">
            {formData.status === "published" ? "Published" : "Draft"}
          </div>
        </div>

        <div className="admin-detail-hero-content">
          <div className="admin-detail-profile">
            <div className="admin-detail-avatar">
              <BookOpen className="h-9 w-9" />
            </div>

            <div>
              <div className="admin-eyebrow">
                <FileText className="h-4 w-4" />
                Resource Creator
              </div>

              <h1 className="admin-page-title">New Resource</h1>

              <p className="admin-page-subtitle">
                Create a new NAMA Insight, Impact Report, or any custom resource
                type, add its details, upload a cover image, and attach the PDF
                file.
              </p>
            </div>
          </div>

          <div className="admin-detail-actions">
            <Button
              variant="secondary"
              onClick={() => submitJournal("draft")}
              disabled={submitting}
              className="admin-hero-secondary-button"
            >
              {submitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save Draft
            </Button>

            <Button
              onClick={() => submitJournal(formData.status)}
              disabled={submitting}
              className="admin-hero-button"
            >
              {submitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              Submit
            </Button>
          </div>
        </div>
      </section>

      <div className="admin-form-grid">
        <section className="admin-form-card admin-form-card-main">
          <div className="admin-form-card-header">
            <div className="admin-detail-card-icon">
              <AlignLeft className="h-5 w-5" />
            </div>

            <div>
              <h2>Resource Details</h2>
              <p>Fill in the content and publishing information.</p>
            </div>
          </div>

          <div className="admin-form-fields">
            <div className="admin-form-field full">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={handleChange("title")}
                placeholder="Resource title"
              />
            </div>

            <div className="admin-form-field">
              <Label htmlFor="publication_date">Publication date</Label>
              <div className="admin-form-input-icon">
                <Calendar className="h-4 w-4" />
                <Input
                  id="publication_date"
                  type="date"
                  value={formData.publication_date}
                  onChange={handleChange("publication_date")}
                />
              </div>
            </div>

            <div className="admin-form-field">
              <Label htmlFor="sort_order">Sort Order</Label>
              <div className="admin-form-input-icon">
                <ListOrdered className="h-4 w-4" />
                <Input
                  id="sort_order"
                  type="number"
                  min="0"
                  value={formData.sort_order}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      sort_order: event.target.value,
                    }))
                  }
                  placeholder="1"
                />
              </div>

              <p className="admin-form-help">
                Use 1, 2, 3, 4 to control the order on the website.
              </p>
            </div>

            <div className="admin-form-field">
              <Label htmlFor="category">Category</Label>
              <div className="admin-form-input-icon">
                <Tag className="h-4 w-4" />
                <Input
                  id="category"
                  value={formData.category}
                  onChange={handleChange("category")}
                  placeholder="research"
                />
              </div>
            </div>

            <div className="admin-form-field">
              <Label htmlFor="resource_type">Resource type</Label>
              <div className="admin-form-input-icon">
                <Type className="h-4 w-4" />
                <Input
                  id="resource_type"
                  list="resource-type-options"
                  value={formData.resource_type}
                  onChange={handleChange("resource_type")}
                  placeholder="Example: nama_insight, impact_report, annual_report"
                />
              </div>

              <datalist id="resource-type-options">
                <option value="nama_insight" />
                <option value="impact_report" />
                <option value="annual_report" />
                <option value="newsletter" />
                <option value="bulletin" />
                <option value="manual" />
              </datalist>

              <p className="admin-form-help">
                You can type any custom resource type manually.
              </p>
            </div>

            <div className="admin-form-field">
              <Label>Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    status: value,
                  }))
                }
              >
                <SelectTrigger className="admin-form-select">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  {STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="admin-form-field full">
              <Label htmlFor="excerpt">Excerpt</Label>
              <div className="admin-form-input-icon">
                <Type className="h-4 w-4" />
                <Input
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange("excerpt")}
                  placeholder="Short excerpt for preview"
                />
              </div>

              <p className="admin-form-help">
                Optional. A brief summary or preview text.
              </p>
            </div>

            <div className="admin-form-field full">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={handleChange("description")}
                rows={4}
                placeholder="Resource description"
              />
            </div>

            <div className="admin-form-field full">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={handleChange("content")}
                rows={7}
                placeholder="Additional detailed content..."
              />

              <p className="admin-form-help">
                Optional. Additional detailed content for the resource.
              </p>
            </div>
          </div>
        </section>

        <aside className="admin-form-side">
          <section className="admin-form-card">
            <div className="admin-form-card-header">
              <div className="admin-detail-card-icon">
                <ImageIcon className="h-5 w-5" />
              </div>

              <div>
                <h2>Cover Image</h2>
                <p>Upload an optional image for this resource.</p>
              </div>
            </div>

            <label className="admin-upload-box" htmlFor="cover_image">
              <Upload className="h-6 w-6" />
              <strong>Choose cover image</strong>
              <span>PNG, JPG, WEBP up to 20MB</span>
            </label>

            <Input
              id="cover_image"
              type="file"
              accept="image/*"
              onChange={handleCoverChange}
              className="admin-hidden-file"
            />

            {coverPreview ? (
              <div className="admin-file-preview">
                <img src={coverPreview} alt="Cover preview" />

                <div>
                  <strong>Cover selected</strong>
                  <p>
                    {coverFile?.name} (
                    {(coverFile?.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                </div>
              </div>
            ) : (
              <p className="admin-form-help">
                Optional. Upload a cover image for the resource.
              </p>
            )}
          </section>

          <section className="admin-form-card">
            <div className="admin-form-card-header">
              <div className="admin-detail-card-icon">
                <FileUp className="h-5 w-5" />
              </div>

              <div>
                <h2>PDF File</h2>
                <p>Required PDF document for this resource.</p>
              </div>
            </div>

            <label className="admin-upload-box" htmlFor="pdf_file">
              <Upload className="h-6 w-6" />
              <strong>Choose PDF file</strong>
              <span>PDF up to 50MB</span>
            </label>

            <Input
              id="pdf_file"
              type="file"
              accept="application/pdf"
              onChange={handlePdfChange}
              className="admin-hidden-file"
            />

            {pdfFile ? (
              <div className="admin-pdf-preview">
                <FileText className="h-5 w-5" />

                <div>
                  <strong>{pdfFile.name}</strong>
                  <p>{(pdfFile.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
            ) : (
              <p className="admin-form-help">
                Required. Upload the PDF file before submitting.
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}