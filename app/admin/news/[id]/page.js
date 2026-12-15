"use client";

import { use, useEffect, useState } from "react";
import AnnouncementForm from "../AnnouncementForm";
import { parseApiError, withAdminToken } from "@/lib/news";

export default function EditAnnouncementPage({ params }) {
  const { id } = use(params);
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await withAdminToken().get(`/admin/news/${id}`);
        setItem(res.data);
      } catch (e) {
        setError(parseApiError(e).message);
      }
    })();
  }, [id]);

  if (error) return <p style={{ padding: 24 }}>Could not load this announcement: {error}</p>;
  if (!item) return <p style={{ padding: 24 }}>Loading…</p>;
  return <AnnouncementForm item={item} />;
}
