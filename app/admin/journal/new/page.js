"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

const DEFAULT_FORM = {
  title: "Sustainable Development in Education",
  description:
    "Exploring sustainable practices in educational institutions and their long-term impact on communities.",
  publication_date: "2024-06-15",
  category: "research",
  content: "",
  excerpt: "",
  status: "draft",
};

// Removed normalizeTagInput function as tags field is no longer needed

export default function NewJournalPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Initialize token when component mounts
  useEffect(() => {
    const token = authService.getStoredToken();
    if (token) {
      console.log("Token found in new journal page:", token);
      apiClient.setToken(token);
    } else {
      console.log("No token found, redirecting to login");
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    return () => {
      if (coverPreview) URL.revokeObjectURL(coverPreview);
    };
  }, [coverPreview]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCoverChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;

    // Validate file size (2MB limit)
    if (file.size > 20 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Cover image must be less than 2MB.",
        variant: "destructive",
      });
      return;
    }

    if (coverPreview) URL.revokeObjectURL(coverPreview);
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  // Removed handleFeaturedChange function as featured image is no longer needed

  const handlePdfChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;

    // Validate file size (10MB limit)
    if (file.size > 20 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "PDF file must be less than 10MB.",
        variant: "destructive",
      });
      return;
    }

    setPdfFile(file);
  };

  const submitJournal = async (statusOverride) => {
    if (submitting) return;

    const statusValue = statusOverride || formData.status || "draft";

    // Validate status value - only allow 'draft' or 'published'
    if (!["draft", "published"].includes(statusValue)) {
      toast({
        title: "Invalid status",
        description: "Status must be either 'draft' or 'published'.",
        variant: "destructive",
      });
      return;
    }
    if (!formData.title.trim()) {
      toast({
        title: "Title required",
        description: "Please enter a journal title before submitting.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.description.trim()) {
      toast({
        title: "Description required",
        description: "Please enter a journal description before submitting.",
        variant: "destructive",
      });
      return;
    }

    if (!pdfFile) {
      toast({
        title: "PDF required",
        description: "Upload the journal PDF to continue.",
        variant: "destructive",
      });
      return;
    }

    try {
      setSubmitting(true);
      const fd = new FormData();
      fd.append("title", formData.title.trim());
      fd.append("description", formData.description.trim());
      if (formData.publication_date)
        fd.append("publication_date", formData.publication_date);
      if (formData.category) fd.append("category", formData.category.trim());
      if (formData.content) fd.append("content", formData.content.trim());
      if (formData.excerpt) fd.append("excerpt", formData.excerpt.trim());
      fd.append("status", statusValue);

      if (coverFile) fd.append("cover_image", coverFile);
      fd.append("journal_pdf", pdfFile);

      await apiClient.postFormData("/admin/journals", fd);

      toast({
        title: "Journal created",
        description: "The journal entry has been saved successfully.",
      });
      router.push("/admin/journal");
    } catch (error) {
      toast({
        title: "Failed to create journal",
        description: error?.message || "Unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/journal">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to journals
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">New Journal</h1>
            <p className="text-muted-foreground">
              Create a new research journal entry and upload its PDF document.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => submitJournal("draft")}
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
            onClick={() => submitJournal(formData.status)}
            disabled={submitting}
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

      <Card>
        <CardHeader>
          <CardTitle>Journal details</CardTitle>
          <CardDescription>
            Fill in the journal metadata and upload supporting files.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={handleChange("title")}
              placeholder="Journal title"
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
            <Label htmlFor="excerpt">Excerpt</Label>
            <Input
              id="excerpt"
              value={formData.excerpt}
              onChange={handleChange("excerpt")}
              placeholder="Short excerpt for preview"
            />
            <p className="text-xs text-muted-foreground">
              Optional. A brief summary or excerpt of the journal.
            </p>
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
            <p className="text-xs text-muted-foreground">
              Optional. Additional detailed content for the journal.
            </p>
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
                  alt="Cover preview"
                  className="h-24 w-24 rounded-md border object-cover"
                />
                <p className="text-xs text-muted-foreground">
                  File: {coverFile?.name} (
                  {(coverFile?.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Optional. Upload a cover image for the journal (max 2MB).
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="pdf_file">Journal PDF</Label>
            <Input
              id="pdf_file"
              type="file"
              accept="application/pdf"
              onChange={handlePdfChange}
            />
            {pdfFile ? (
              <p className="text-xs text-muted-foreground">
                Selected file: {pdfFile.name} (
                {(pdfFile.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Required. Upload the journal PDF file (max 10MB).
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
