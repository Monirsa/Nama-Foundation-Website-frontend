"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Save, Send } from "lucide-react";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

const RESOURCE_TYPE_OPTIONS = [
  { value: "nama_insight", label: "NAMA Insight" },
  { value: "impact_report", label: "Impact Report" },
];

const EMPTY_FORM = {
  title: "",
  description: "",
  publication_date: "",
  category: "",
  resource_type: "nama_insight",
  content: "",
  excerpt: "",
  status: "draft",
};

export default function EditJournalPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();

  const journalId = useMemo(() => {
    return Array.isArray(params?.id) ? params.id[0] : params?.id;
  }, [params]);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [existingCoverUrl, setExistingCoverUrl] = useState("");
  const [existingPdfUrl, setExistingPdfUrl] = useState("");

  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [pdfFile, setPdfFile] = useState(null);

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
      if (coverPreview) URL.revokeObjectURL(coverPreview);
    };
  }, [coverPreview]);

  useEffect(() => {
    if (!journalId) return;

    const fetchJournal = async () => {
      try {
        setLoading(true);

        const response = await apiClient.get(`/admin/journals/${journalId}`);

        const item = response?.data || response?.data?.data || response;

        const journal = response?.success
          ? response.data
          : response?.data?.data
          ? response.data.data
          : response;

        const data = journal?.data ? journal.data : journal;

        if (!data?.id) {
          throw new Error("Resource not found.");
        }

        setFormData({
          title: data.title || "",
          description: data.description || "",
          publication_date: data.publication_date || "",
          category: data.category || "",
          resource_type: data.resource_type || "nama_insight",
          content: data.content || "",
          excerpt: data.excerpt || "",
          status: data.status || "draft",
        });

        setExistingCoverUrl(data.cover_image_url || data.cover_image || "");
        setExistingPdfUrl(data.journal_pdf_url || data.journal_pdf || "");
      } catch (error) {
        console.error("Failed to load resource", error);
        toast({
          title: "Failed to load resource",
          description: error?.message || "Unexpected error occurred.",
          variant: "destructive",
        });
        router.push("/admin/journal");
      } finally {
        setLoading(false);
      }
    };

    fetchJournal();
  }, [journalId, router, toast]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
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

    if (coverPreview) URL.revokeObjectURL(coverPreview);

    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handlePdfChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "PDF file must be less than 20MB.",
        variant: "destructive",
      });
      return;
    }

    setPdfFile(file);
  };

  const submitUpdate = async (statusOverride) => {
    if (submitting || !journalId) return;

    const statusValue = statusOverride || formData.status || "draft";

    if (!["draft", "published"].includes(statusValue)) {
      toast({
        title: "Invalid status",
        description: "Status must be either draft or published.",
        variant: "destructive",
      });
      return;
    }

    if (!["nama_insight", "impact_report"].includes(formData.resource_type)) {
      toast({
        title: "Invalid resource type",
        description: "Please choose a valid resource type.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.title.trim()) {
      toast({
        title: "Title required",
        description: "Please enter a title before saving.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.description.trim()) {
      toast({
        title: "Description required",
        description: "Please enter a description before saving.",
        variant: "destructive",
      });
      return;
    }

    try {
      setSubmitting(true);

      const fd = new FormData();
      fd.append("_method", "PUT");
      await apiClient.postFormData(`/admin/journals/${journalId}`, fd);
      fd.append("title", formData.title.trim());
      fd.append("description", formData.description.trim());

      if (formData.publication_date) {
        fd.append("publication_date", formData.publication_date);
      }

      if (formData.category) {
        fd.append("category", formData.category.trim());
      }

      fd.append("resource_type", formData.resource_type);

      if (formData.content) {
        fd.append("content", formData.content.trim());
      }

      if (formData.excerpt) {
        fd.append("excerpt", formData.excerpt.trim());
      }

      fd.append("status", statusValue);

      if (coverFile) {
        fd.append("cover_image", coverFile);
      }

      if (pdfFile) {
        fd.append("journal_pdf", pdfFile);
      }

      await apiClient.postFormData(`/admin/journals/${journalId}`, fd);

      toast({
        title: "Resource updated",
        description: "The resource has been updated successfully.",
      });

      router.push("/admin/journal");
    } catch (error) {
      console.error("Failed to update resource", error);
      toast({
        title: "Failed to update resource",
        description: error?.message || "Unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="text-muted-foreground">Loading resource...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/journal">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to resources
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Edit Resource
            </h1>
            <p className="text-muted-foreground">
              Update the resource details, files, and publishing status.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => submitUpdate("draft")}
            disabled={submitting}
          >
            {submitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            Save draft
          </Button>

          <Button
            onClick={() => submitUpdate(formData.status)}
            disabled={submitting}
          >
            {submitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Update
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resource details</CardTitle>
          <CardDescription>
            Change the content and files for this resource.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={handleChange("title")}
              placeholder="Resource title"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="publication_date">Publication date</Label>
              <Input
                id="publication_date"
                type="date"
                value={formData.publication_date}
                onChange={handleChange("publication_date")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={handleChange("category")}
                placeholder="research"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Resource type</Label>
            <Select
              value={formData.resource_type}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, resource_type: value }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select resource type" />
              </SelectTrigger>
              <SelectContent>
                {RESOURCE_TYPE_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt</Label>
            <Input
              id="excerpt"
              value={formData.excerpt}
              onChange={handleChange("excerpt")}
              placeholder="Short excerpt for preview"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={handleChange("description")}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={handleChange("content")}
              rows={6}
              placeholder="Additional detailed content..."
            />
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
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
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cover_image">Cover image</Label>
            <Input
              id="cover_image"
              type="file"
              accept="image/*"
              onChange={handleCoverChange}
            />

            {coverPreview ? (
              <div className="mt-2 space-y-2">
                <img
                  src={coverPreview}
                  alt="New cover preview"
                  className="h-24 w-24 rounded-md border object-cover"
                />
                <p className="text-xs text-muted-foreground">
                  New file: {coverFile?.name} (
                  {(coverFile?.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              </div>
            ) : existingCoverUrl ? (
              <div className="mt-2 space-y-2">
                <img
                  src={existingCoverUrl}
                  alt="Current cover"
                  className="h-24 w-24 rounded-md border object-cover"
                />
                <p className="text-xs text-muted-foreground">
                  Current cover image
                </p>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Optional. Upload a new cover image to replace the current one.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="pdf_file">PDF file</Label>
            <Input
              id="pdf_file"
              type="file"
              accept="application/pdf"
              onChange={handlePdfChange}
            />

            {pdfFile ? (
              <p className="text-xs text-muted-foreground">
                New PDF: {pdfFile.name} (
                {(pdfFile.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            ) : existingPdfUrl ? (
              <div className="text-xs text-muted-foreground">
                <span>Current PDF attached. </span>
                <a
                  href={existingPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Open current PDF
                </a>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Upload a PDF only if you want to replace the current one.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}