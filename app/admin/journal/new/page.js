"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Save, Send } from "lucide-react";
import { apiClient } from "@/lib/api-client";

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
  { value: "DRAFT", label: "Draft" },
  { value: "IN_REVIEW", label: "In review" },
  { value: "PUBLISHED", label: "Published" },
  { value: "ARCHIVED", label: "Archived" },
];

const DEFAULT_FORM = {
  title: "Sustainable Development in Education",
  description:
    "Exploring sustainable practices in educational institutions and their long-term impact on communities.",
  author: "Dr. Emma Wilson",
  publication_date: "2024-06-15",
  category: "research",
  tags: "sustainability, education, environment, community",
  status: "DRAFT",
};

const normalizeTagInput = (value) =>
  value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .join(",");

export default function NewJournalPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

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
    if (coverPreview) URL.revokeObjectURL(coverPreview);
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handlePdfChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;
    setPdfFile(file);
  };

  const submitJournal = async (statusOverride) => {
    if (submitting) return;

    const statusValue = statusOverride || formData.status || "DRAFT";
    if (!formData.title.trim()) {
      toast({
        title: "Title required",
        description: "Please enter a journal title before submitting.",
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
      fd.append("author", formData.author.trim());
      if (formData.publication_date)
        fd.append("publication_date", formData.publication_date);
      if (formData.category) fd.append("category", formData.category.trim());
      fd.append("tags", normalizeTagInput(formData.tags));
      fd.append("status", statusValue);

      if (coverFile) fd.append("cover_image", coverFile);
      fd.append("journal_file", pdfFile);

      await apiClient.postFormData("/journals/", fd);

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
            onClick={() => submitJournal("DRAFT")}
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
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={handleChange("title")}
                placeholder="Journal title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author">Author</Label>
              <Input
                id="author"
                value={formData.author}
                onChange={handleChange("author")}
                placeholder="Author name"
              />
            </div>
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
            <Label htmlFor="tags">Tags</Label>
            <Input
              id="tags"
              value={formData.tags}
              onChange={handleChange("tags")}
              placeholder="Comma separated tags"
            />
            <p className="text-xs text-muted-foreground">
              Example: sustainability, education, environment, community
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={handleChange("description")}
              rows={6}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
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
                <img
                  src={coverPreview}
                  alt="Cover preview"
                  className="mt-2 h-24 w-24 rounded-md border object-cover"
                />
              ) : (
                <p className="text-xs text-muted-foreground">
                  Optional. Upload a cover image for the journal.
                </p>
              )}
            </div>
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
                Selected file: {pdfFile.name}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Required. Upload the journal PDF file.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
