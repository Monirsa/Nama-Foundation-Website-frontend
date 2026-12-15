"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Megaphone, ImagePlus, X } from "lucide-react";
import { NEWS_CHANGED_EVENT, parseApiError, withAdminToken } from "@/lib/news";

/** Create (no `item`) or edit (with `item`) a hand-written announcement. */
export default function AnnouncementForm({ item = null }) {
  const router = useRouter();
  const [title, setTitle] = useState(item?.title || "");
  const [caption, setCaption] = useState(item?.caption || "");
  const [link, setLink] = useState(item?.permalink || "");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(item?.media_url || null);
  const [removeImage, setRemoveImage] = useState(false);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!image) return;
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const submit = async (publish) => {
    setSaving(true);
    setErrors({});

    const fd = new FormData();
    fd.append("title", title);
    fd.append("caption", caption);
    if (link) fd.append("link", link);
    if (image) fd.append("image", image);
    if (removeImage && !image) fd.append("remove_image", "1");
    fd.append("publish", publish ? "1" : "0");

    try {
      const client = withAdminToken();
      if (item) {
        fd.append("_method", "PUT");
        await client.postFormData(`/admin/news/${item.id}`, fd);
      } else {
        await client.postFormData("/admin/news", fd);
      }
      window.dispatchEvent(new Event(NEWS_CHANGED_EVENT));
      toast.success(
        publish ? "Published: it is now on the News page" : "Saved as draft (in Pending)"
      );
      router.push(`/admin/news`);
    } catch (e) {
      const err = parseApiError(e);
      setErrors(err.errors || {});
      toast.error("Could not save", { description: err.message });
    } finally {
      setSaving(false);
    }
  };

  const fieldError = (name) =>
    errors[name] ? <p className="field-error">{errors[name][0]}</p> : null;

  return (
    <div className="admin-events-page">
      <style jsx>{`
        .form-card {
          background: #fff;
          border: 1px solid #ece7d6;
          border-radius: 18px;
          padding: 24px;
          max-width: 820px;
        }
        label {
          display: block;
          font-weight: 700;
          font-size: 14px;
          margin: 0 0 6px;
          color: #121235;
        }
        .hint {
          font-weight: 400;
          color: #888;
          font-size: 12px;
          margin-left: 6px;
        }
        .field {
          margin-bottom: 18px;
        }
        input[type="text"],
        input[type="url"],
        textarea {
          width: 100%;
          border: 1px solid #e5e0cf;
          border-radius: 12px;
          padding: 10px 12px;
          font-size: 15px;
          background: #fffdf7;
        }
        textarea {
          min-height: 180px;
          resize: vertical;
        }
        :global(.field-error) {
          color: #b42318;
          font-size: 13px;
          margin: 6px 0 0;
        }
        .image-box {
          border: 1px dashed #d9cfae;
          border-radius: 14px;
          padding: 14px;
          display: flex;
          gap: 14px;
          align-items: center;
          flex-wrap: wrap;
        }
        .image-box img {
          width: 200px;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: 10px;
        }
        .pick {
          display: inline-flex;
          gap: 6px;
          align-items: center;
          padding: 9px 14px;
          border-radius: 10px;
          background: #f5f3ec;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
        }
        .pick input {
          display: none;
        }
        .link-btn {
          border: 0;
          background: none;
          color: #b42318;
          font-size: 13px;
          display: inline-flex;
          gap: 4px;
          align-items: center;
          cursor: pointer;
        }
        .buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .btn {
          padding: 11px 18px;
          border-radius: 12px;
          font-weight: 800;
          font-size: 14px;
          border: 1px solid #e5e0cf;
          background: #fff;
          cursor: pointer;
        }
        .btn.primary {
          background: #ddba3a;
          border-color: #ddba3a;
          color: #121235;
        }
        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        :global(a.news-back) {
          display: inline-flex;
          gap: 6px;
          align-items: center;
          color: #555;
          font-size: 14px;
          margin-bottom: 12px;
          text-decoration: none;
        }
      `}</style>

      <Link href="/admin/news" className="news-back">
        <ArrowLeft className="h-4 w-4" /> Back to News
      </Link>

      <section className="admin-page-hero">
        <div className="admin-page-hero-content">
          <div>
            <div className="admin-eyebrow">
              <Megaphone className="h-4 w-4" />
              Announcement
            </div>
            <h1 className="admin-page-title">
              {item ? "Edit announcement" : "New announcement"}
            </h1>
            <p className="admin-page-subtitle">
              Announcements appear on the News page next to NAMA&apos;s social
              media posts.
            </p>
          </div>
        </div>
      </section>

      <form className="form-card" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input id="title" type="text" value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} />
          {fieldError("title")}
        </div>

        <div className="field">
          <label htmlFor="caption">Text</label>
          <textarea id="caption" value={caption} onChange={(e) => setCaption(e.target.value)} />
          {fieldError("caption")}
        </div>

        <div className="field">
          <label htmlFor="link">
            Link <span className="hint">optional, shown as &quot;Read more&quot;</span>
          </label>
          <input id="link" type="url" placeholder="https://" value={link} onChange={(e) => setLink(e.target.value)} />
          {fieldError("link")}
        </div>

        <div className="field">
          <label>
            Image <span className="hint">optional, JPG or PNG up to 5 MB</span>
          </label>
          <div className="image-box">
            {preview && !removeImage && <img src={preview} alt="" />}
            <label className="pick">
              <ImagePlus className="h-4 w-4" />
              {preview && !removeImage ? "Change image" : "Choose image"}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setImage(e.target.files?.[0] || null);
                  setRemoveImage(false);
                }}
              />
            </label>
            {preview && !removeImage && (
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setImage(null);
                  setPreview(null);
                  setRemoveImage(true);
                }}
              >
                <X className="h-4 w-4" /> Remove image
              </button>
            )}
          </div>
          {fieldError("image")}
        </div>

        <div className="buttons">
          <button type="button" className="btn primary" disabled={saving} onClick={() => submit(true)}>
            {saving ? "Saving…" : item?.status === "approved" ? "Save" : "Publish"}
          </button>
          <button type="button" className="btn" disabled={saving} onClick={() => submit(false)}>
            {item?.status === "approved" ? "Unpublish (move to pending)" : "Save as draft"}
          </button>
        </div>
      </form>
    </div>
  );
}
