// app/components/JournalShowcaseFlipbook.jsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { apiClient } from "@/lib/api-client";

// Font Awesome chevrons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

// Lucide React icons for toolbar
import {
  Grid3x3,
  List,
  ZoomIn,
  ZoomOut,
  Maximize,
  Share2,
  MoreVertical,
  Download,
  FileText,
  ChevronsLeft,
  ChevronsRight,
  Volume2,
  VolumeX,
} from "lucide-react";

// client-only react-pdf components
const Document = dynamic(() => import("react-pdf").then((m) => m.Document), {
  ssr: false,
});
const Page = dynamic(() => import("react-pdf").then((m) => m.Page), {
  ssr: false,
});

export default function JournalShowcaseFlipbook() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch journals from API
  useEffect(() => {
    const fetchJournals = async () => {
      try {
        setLoading(true);
        setError(null);

        let allJournals = [];
        let currentPage = 1;
        let hasMorePages = true;

        while (hasMorePages) {
          const response = await apiClient.get(`/journals?page=${currentPage}`);

          if (response?.success && response?.data) {
            const journals = Array.isArray(response.data.data)
              ? response.data.data
              : [];

            allJournals = [...allJournals, ...journals];

            const totalPages = response.data.last_page || 1;
            hasMorePages = currentPage < totalPages;
            currentPage++;
          } else {
            hasMorePages = false;
          }
        }

        const mappedItems = allJournals
          .filter((journal) => {
            const status = (journal.status || "").toLowerCase().trim();
            const hasPdf =
              journal.journal_pdf_url ||
              journal.pdf_url ||
              journal.pdf ||
              journal.journal_pdf;

            return status === "published" && hasPdf;
          })
          .map((journal) => ({
            id: journal.id,
            title: journal.title || "Untitled",
            coverSrc:
              journal.cover_image_url ||
              journal.cover_image ||
              "/img/default-cover.jpg",
            pdfUrl:
              journal.journal_pdf_url ||
              journal.pdf_url ||
              journal.pdf ||
              journal.journal_pdf,
            description: journal.description || journal.excerpt || "",
            publicationDate: journal.publication_date || journal.published_at,
            category: journal.category || "",
            sortOrder: Number(journal.sort_order || 0),
            resourceType: (
              journal.resource_type ||
              journal.type ||
              journal.category_type ||
              journal.report_type ||
              "nama_insight"
            )
              .toString()
              .toLowerCase()
              .trim()
              .replace(/\s+/g, "_"),
          }))
          .sort((a, b) => {
            if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
            return (
              new Date(b.publicationDate || 0) -
              new Date(a.publicationDate || 0)
            );
          });

        console.log("Mapped resources:", mappedItems);
        setItems(mappedItems);
      } catch (err) {
        console.error("Error fetching journals:", err);
        setError(err?.message || "Failed to load journals");
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJournals();
  }, []);

  const namaInsights = useMemo(
    () =>
      items.filter((item) => {
        const type = (item.resourceType || "").toLowerCase().trim();
        return (
          type === "nama_insight" ||
          type === "our_nama_insight" ||
          type === "insight" ||
          type === "nama insight"
        );
      }),
    [items]
  );

  const impactReports = useMemo(
    () =>
      items.filter((item) => {
        const type = (item.resourceType || "").toLowerCase().trim();
        return (
          type === "impact_report" ||
          type === "our_impact_report" ||
          type === "report" ||
          type === "impact report"
        );
      }),
    [items]
  );

  const [open, setOpen] = useState(false);
  const [activePdf, setActivePdf] = useState(null);
  const [pdfReady, setPdfReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { pdfjs } = await import("react-pdf");

        let workerUrl = null;
        try {
          workerUrl = (
            await import(
              "react-pdf/node_modules/pdfjs-dist/build/pdf.worker.min.mjs?url"
            )
          ).default;
        } catch (_) {
          try {
            workerUrl = (
              await import("pdfjs-dist/build/pdf.worker.min.mjs?url")
            ).default;
          } catch (_) {
            if (typeof window !== "undefined") {
              workerUrl = "/pdf.worker.min.mjs";
            } else {
              workerUrl =
                "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.mjs";
            }
          }
        }

        if (mounted && workerUrl && typeof workerUrl === "string") {
          pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
          setPdfReady(true);
        } else if (mounted) {
          const fallbackWorker =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.mjs";
          pdfjs.GlobalWorkerOptions.workerSrc = fallbackWorker;
          setPdfReady(true);
        }
      } catch (error) {
        console.error("Error loading PDF.js worker:", error);
        if (mounted) {
          setPdfReady(true);
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const resolvedPdfUrl = useMemo(() => {
    if (!activePdf || typeof window === "undefined") return null;
    const url = activePdf.startsWith("http")
      ? activePdf
      : `${window.location.origin}${activePdf}`;
    return url;
  }, [activePdf]);

  useEffect(() => {
    const calc = () => {
      const vw = Math.min(window.innerWidth, 1600);
      const vh = window.innerHeight;
      const w = Math.max(720, Math.min(vw * 0.92, 1400));
      const h = Math.max(460, Math.min(vh * 0.84, (w / 16) * 10));
      return { w: Math.floor(w), h: Math.floor(h) };
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const openPdf = (url) => {
    if (!url) return;
    setActivePdf(url);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setTimeout(() => setActivePdf(null), 150);
  };

  return (
    <>
      <section className="ul-breadcrumb ul-section-spacing Resources-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Resources</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Resources</li>
          </ul>
        </div>
      </section>

      <section className="ul-section-spacing">
        <div className="ul-container">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-neutral-600">Loading resources...</div>
            </div>
          )}

          {error && (
            <div className="flex items-center justify-center py-12">
              <div className="text-red-600">Error: {error}</div>
            </div>
          )}

          {!loading && !error && items.length === 0 && (
            <div className="flex items-center justify-center py-12">
              <div className="text-neutral-600">
                No resources available at the moment.
              </div>
            </div>
          )}

          {!loading && !error && items.length > 0 && (
            <>
              <style jsx global>{`
                .resource-section {
                  margin-bottom: clamp(55px, 6vw, 110px);
                }

                .resource-section:last-child {
                  margin-bottom: 0;
                }

                .resource-section-header {
                  display: flex;
                  align-items: center;
                  gap: clamp(14px, 1.4vw, 26px);
                  margin-bottom: clamp(26px, 2.8vw, 44px);
                }

                .resource-section-label {
                  white-space: nowrap;
                  margin: 0;
                  line-height: 1;
                  text-transform: uppercase;
                  letter-spacing: 0.02em;
                  font-size: clamp(18px, 1.55vw, 28px);
                  font-weight: 700;
                  font-family: var(--font-quicksand), var(--font-primary),
                    sans-serif;
                  color: #1f2b6c;
                }

                .resource-section-line {
                  position: relative;
                  flex: 1;
                  height: 2px;
                  border-radius: 999px;
                  overflow: hidden;
                  background: linear-gradient(
                    90deg,
                    rgba(219, 178, 55, 0.15) 0%,
                    rgba(219, 178, 55, 0.95) 18%,
                    rgba(243, 210, 97, 1) 50%,
                    rgba(219, 178, 55, 0.95) 82%,
                    rgba(219, 178, 55, 0.15) 100%
                  );
                  box-shadow: 0 0 8px rgba(219, 178, 55, 0.18),
                    0 0 16px rgba(219, 178, 55, 0.08);
                }

                .resource-section-line::before {
                  content: "";
                  position: absolute;
                  top: -1px;
                  left: -22%;
                  width: 22%;
                  height: 4px;
                  border-radius: 999px;
                  background: linear-gradient(
                    90deg,
                    rgba(255, 255, 255, 0) 0%,
                    rgba(255, 248, 220, 0.55) 40%,
                    rgba(255, 255, 255, 0.95) 52%,
                    rgba(255, 248, 220, 0.55) 64%,
                    rgba(255, 255, 255, 0) 100%
                  );
                  filter: blur(0.4px);
                  animation: goldShine 3.2s ease-in-out infinite;
                }

                .resource-grid {
                  justify-content: center;
                }

                .journal-cover-wrapper {
                  position: relative;
                  margin-bottom: clamp(24px, 2vw, 36px);
                }

                .journal-cover {
                  position: relative;
                  background: var(--white);
                  overflow: hidden;
                  box-shadow: 0px 8px 30px rgba(0, 0, 0, 0.12);
                  transition: all 0.4s ease;
                  cursor: pointer;
                  aspect-ratio: 3/4;
                  display: flex;
                  flex-direction: column;
                  border-radius: 0;
                }

                .journal-cover:hover {
                  transform: translateY(-8px);
                  box-shadow: 0px 16px 50px rgba(0, 0, 0, 0.2);
                }

                .journal-cover-img {
                  position: relative;
                  width: 100%;
                  height: 100%;
                  overflow: hidden;
                  background: var(--ul-gray3);
                }

                .journal-cover-img img {
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                  transition: transform 0.4s ease;
                }

                .journal-cover:hover .journal-cover-img img {
                  transform: scale(1.03);
                }

                .journal-title-under {
                  margin-top: 12px;
                  text-align: center;
                  font-size: clamp(14px, 1vw, 16px);
                  font-weight: 600;
                  line-height: 1.4;
                  color: var(--ul-black);
                }

                .empty-section-note {
                  text-align: center;
                  color: #777;
                  padding: 10px 0 0;
                }

                @keyframes goldShine {
                  0% {
                    left: -22%;
                    opacity: 0;
                  }
                  20% {
                    opacity: 1;
                  }
                  50% {
                    opacity: 0.95;
                  }
                  80% {
                    opacity: 1;
                  }
                  100% {
                    left: 100%;
                    opacity: 0;
                  }
                }

                @media screen and (max-width: 991px) {
                  .resource-section-header {
                    gap: 10px;
                    margin-bottom: 24px;
                  }

                  .resource-section-label {
                    font-size: clamp(16px, 3.8vw, 22px);
                  }

                  .resource-section-line {
                    height: 2px;
                  }
                }

                @media screen and (max-width: 575px) {
                  .resource-section-header {
                    gap: 8px;
                  }

                  .resource-section-label {
                    font-size: clamp(15px, 4.2vw, 19px);
                    white-space: normal;
                    max-width: 52%;
                    line-height: 1.15;
                  }
                }
              `}</style>

              <ResourceSection
                title="OUR NAMA INSIGHT"
                items={namaInsights}
                openPdf={openPdf}
              />

              <ResourceSection
                title="OUR IMPACT REPORT"
                items={impactReports}
                openPdf={openPdf}
              />
            </>
          )}
        </div>

        {open && resolvedPdfUrl && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-800"
            onClick={close}
            style={{ padding: 0 }}
          >
            <div
              className="relative overflow-hidden bg-gray-800 w-full h-full"
              onClick={(e) => e.stopPropagation()}
              style={{ display: "flex", flexDirection: "column" }}
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-black shadow-md transition hover:scale-105 hover:bg-white"
                style={{ zIndex: 1000 }}
              >
                ×
              </button>

              <TwoPageSpread
                file={resolvedPdfUrl}
                width={typeof window !== "undefined" ? window.innerWidth : 1920}
                height={
                  typeof window !== "undefined" ? window.innerHeight : 1080
                }
                showCover
                pdfReady={pdfReady}
              />
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function ResourceSection({ title, items, openPdf }) {
  return (
    <div className="resource-section">
      <div className="resource-section-header">
        <h3 className="resource-section-label">{title}</h3>
        <div className="resource-section-line" />
      </div>

      {items.length > 0 ? (
        <div className="row ul-bs-row resource-grid">
          {items.map((it, index) => (
            <div
              key={it.id || it.pdfUrl || index}
              className="col-lg-2 col-md-3 col-sm-4 col-6"
            >
              <div className="journal-cover-wrapper">
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openPdf(it.pdfUrl);
                  }}
                  className="journal-cover"
                >
                  <div className="journal-cover-img">
                    <Image
                      src={it.coverSrc}
                      alt={it.title}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 16vw"
                      style={{ objectFit: "cover" }}
                      unoptimized={it.coverSrc?.startsWith("http") || false}
                    />
                  </div>
                </div>

                <h4 className="journal-title-under">{it.title}</h4>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-section-note">
          No items available in this section.
        </div>
      )}
    </div>
  );
}

/* ---------------- Two-page spread (swipe / click / arrows) ---------------- */

const PDF_OPTIONS = {
  httpHeaders: {},
  withCredentials: false,
  cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/",
  cMapPacked: true,
  standardFontDataUrl:
    "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/",
};

function TwoPageSpread({ file, height, showCover = true, pdfReady = true }) {
  const [numPages, setNumPages] = useState(null);
  const [leftPage, setLeftPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [singlePageMode, setSinglePageMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showMoreMenu && !event.target.closest(".more-options-menu")) {
        setShowMoreMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMoreMenu]);

  const pdfOptions = PDF_OPTIONS;

  const wrapRef = useRef(null);
  const [wrap, setWrap] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const recalc = () => {
      if (!wrapRef.current) return;
      const r = wrapRef.current.getBoundingClientRect();
      setWrap({ w: r.width, h: r.height });
    };
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  const lastLeftPage = (total, cover) => {
    if (cover) return total <= 1 ? 1 : total % 2 === 0 ? total - 1 : total;
    return total % 2 === 0 ? total - 1 : total;
  };

  const next = () => {
    if (!numPages || isFlipping) return;
    setIsFlipping(true);
    setFlipDirection("next");
    const step = singlePageMode ? 1 : showCover && leftPage === 1 ? 1 : 2;
    setTimeout(() => {
      setLeftPage((p) => Math.min(p + step, lastLeftPage(numPages, showCover)));
      setTimeout(() => {
        setIsFlipping(false);
        setFlipDirection(null);
      }, 50);
    }, 300);
  };

  const prev = () => {
    if (!numPages || isFlipping) return;
    setIsFlipping(true);
    setFlipDirection("prev");
    const step = singlePageMode ? 1 : showCover && leftPage <= 2 ? 1 : 2;
    setTimeout(() => {
      setLeftPage((p) => Math.max(showCover ? 1 : 2, p - step));
      setTimeout(() => {
        setIsFlipping(false);
        setFlipDirection(null);
      }, 50);
    }, 300);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [numPages, leftPage]);

  const panStartPos = useRef({ x: 0, y: 0 });
  const panCurrentPos = useRef({ x: 0, y: 0 });
  const isPanning = useRef(false);
  const isZoomedIn = zoom > 1;

  const handlePanStart = (e) => {
    if (!isZoomedIn) {
      dragX.current = e.touches?.[0]?.clientX ?? e.clientX ?? null;
      return;
    }

    isPanning.current = true;
    setIsDragging(true);
    const clientX = e.touches?.[0]?.clientX ?? e.clientX ?? 0;
    const clientY = e.touches?.[0]?.clientY ?? e.clientY ?? 0;
    panStartPos.current = { x: clientX, y: clientY };
    panCurrentPos.current = { x: panPosition.x, y: panPosition.y };
  };

  const handlePanMove = (e) => {
    if (!isPanning.current || !isZoomedIn) return;

    e.preventDefault();
    const clientX = e.touches?.[0]?.clientX ?? e.clientX ?? 0;
    const clientY = e.touches?.[0]?.clientY ?? e.clientY ?? 0;

    const dx = clientX - panStartPos.current.x;
    const dy = clientY - panStartPos.current.y;

    const newX = panCurrentPos.current.x + dx;
    const newY = panCurrentPos.current.y + dy;

    if (wrapRef.current) {
      const container = wrapRef.current.getBoundingClientRect();
      const estimatedPageHeight =
        Math.max(container.height, container.width / spreadAspect) * zoom;
      const estimatedPageWidth = estimatedPageHeight * spreadAspect;

      const maxX = Math.max(0, (estimatedPageWidth - container.width) / 2);
      const maxY = Math.max(0, (estimatedPageHeight - container.height) / 2);

      setPanPosition({
        x: Math.max(-maxX, Math.min(maxX, newX)),
        y: Math.max(-maxY, Math.min(maxY, newY)),
      });
    }
  };

  const handlePanEnd = (e) => {
    if (isPanning.current) {
      isPanning.current = false;
      setIsDragging(false);
      return;
    }

    if (dragX.current == null) return;
    const x1 = e.changedTouches?.[0]?.clientX ?? e.clientX ?? null;
    const dx = (x1 ?? 0) - (dragX.current ?? 0);
    dragX.current = null;
    if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
  };

  useEffect(() => {
    if (zoom <= 1) {
      setPanPosition({ x: 0, y: 0 });
    }
  }, [zoom]);

  const dragX = useRef(null);

  const rightPage = useMemo(() => {
    if (!numPages) return null;
    if (singlePageMode) return null;
    if (showCover && leftPage === 1) return null;
    const right = leftPage + 1;
    return right <= numPages ? right : null;
  }, [leftPage, numPages, showCover, singlePageMode]);

  const singleAspect = 0.7071;
  const spreadAspect =
    singlePageMode || !rightPage ? singleAspect : singleAspect * 2;
  const pad = 10;
  const gap = 0;

  const containerH =
    wrap.h ||
    height ||
    (typeof window !== "undefined" ? window.innerHeight : 800);
  const containerW =
    wrap.w || (typeof window !== "undefined" ? window.innerWidth : 1200);

  const navButtonWidth = 60;
  const toolbarHeight = 50;
  const availH = Math.max(400, containerH - pad * 2 - toolbarHeight);
  const availW = Math.max(
    500,
    containerW -
      pad * 2 -
      navButtonWidth * 2 -
      (spreadAspect > singleAspect ? gap : 0)
  );

  const heightBasedSize = availH;
  const widthBasedSize = availW / spreadAspect;
  const basePageHeight = Math.floor(Math.min(heightBasedSize, widthBasedSize));
  const pageHeight = Math.floor(basePageHeight * zoom);
  const dpr = Math.min(
    (typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1,
    1.5
  );

  return (
    <div
      className="flex h-full w-full flex-col"
      style={{ position: "relative", padding: "20px", minHeight: 0 }}
    >
      <div
        className="flex flex-1 items-center justify-center gap-4"
        style={{ minHeight: 0 }}
      >
        <button
          onClick={prev}
          disabled={
            isFlipping ||
            (showCover && leftPage === 1) ||
            (!showCover && leftPage <= 2)
          }
          className="flex-shrink-0 rounded-full bg-white/20 backdrop-blur-sm p-4 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-white shadow-lg border border-white/20 hover:scale-110"
          style={{
            width: "60px",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
          aria-label="Previous page"
        >
          <FontAwesomeIcon icon={faChevronLeft} size="lg" />
        </button>

        <div
          className="flex-1 flex items-center justify-center w-full"
          style={{ minHeight: 0, overflow: "hidden" }}
        >
          <div
            ref={wrapRef}
            className="relative flex items-center justify-center w-full h-full"
            onPointerDown={handlePanStart}
            onPointerMove={handlePanMove}
            onPointerUp={handlePanEnd}
            onTouchStart={handlePanStart}
            onTouchMove={handlePanMove}
            onTouchEnd={handlePanEnd}
            style={{
              width: "100%",
              height: "100%",
              touchAction: "none",
              userSelect: "none",
              background: "transparent",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: isZoomedIn ? "hidden" : "visible",
              cursor: isZoomedIn
                ? isDragging
                  ? "grabbing"
                  : "grab"
                : "default",
            }}
          >
            {!pdfReady ? (
              <div className="flex h-full w-full items-center justify-center text-white">
                <div>Initializing PDF viewer…</div>
              </div>
            ) : (
              <Document
                file={file}
                onLoadSuccess={({ numPages }) => {
                  setNumPages(numPages);
                  setLeftPage(showCover ? 1 : 2);
                  setLoading(false);
                  setError(null);
                }}
                onLoadError={(e) => {
                  console.error("PDF load error:", e);
                  setError(e?.message || "Failed to load PDF");
                  setLoading(false);
                }}
                loading={
                  <div className="flex h-full w-full items-center justify-center text-white">
                    <div>Loading PDF…</div>
                  </div>
                }
                error={
                  <div className="flex h-full w-full flex-col items-center justify-center text-white">
                    <div className="text-red-300 mb-2">Failed to load PDF</div>
                    {error && (
                      <div className="text-sm text-white/70">{error}</div>
                    )}
                  </div>
                }
                crossOrigin="anonymous"
                options={pdfOptions}
              >
                <div
                  className="flex items-center justify-center gap-0 relative"
                  style={{
                    perspective: "2000px",
                    transformStyle: "preserve-3d",
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: isZoomedIn
                      ? `translate(${panPosition.x}px, ${panPosition.y}px)`
                      : "none",
                    transition: isDragging ? "none" : "transform 0.1s ease-out",
                  }}
                >
                  {numPages && leftPage <= numPages && (
                    <div
                      className="relative bg-white"
                      style={{
                        transform:
                          isFlipping && flipDirection === "next"
                            ? "rotateY(-180deg) translateX(-20px)"
                            : isFlipping && flipDirection === "prev"
                            ? "rotateY(0deg)"
                            : "rotateY(0deg)",
                        transition: isFlipping
                          ? "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
                          : "transform 0.3s ease-out",
                        boxShadow:
                          isFlipping && flipDirection === "next"
                            ? "-20px 0 40px rgba(0, 0, 0, 0.4), inset -2px 0 0 rgba(0, 0, 0, 0.2)"
                            : "-8px 0 20px rgba(0, 0, 0, 0.2), inset -1px 0 0 rgba(0, 0, 0, 0.05)",
                        transformOrigin: "right center",
                        zIndex: rightPage
                          ? isFlipping && flipDirection === "next"
                            ? 3
                            : 1
                          : 2,
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <Page
                        pageNumber={leftPage}
                        height={pageHeight}
                        scale={dpr}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        renderMode="canvas"
                      />
                      <div
                        className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-50"
                        style={{ pointerEvents: "none" }}
                      />
                    </div>
                  )}

                  {rightPage && (
                    <div
                      className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-r from-gray-400 via-gray-600 to-gray-400 opacity-30"
                      style={{
                        zIndex: 3,
                        boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.2)",
                        pointerEvents: "none",
                      }}
                    />
                  )}

                  {rightPage && (
                    <div
                      className="relative bg-white"
                      style={{
                        transform:
                          isFlipping && flipDirection === "prev"
                            ? "rotateY(180deg) translateX(20px)"
                            : isFlipping && flipDirection === "next"
                            ? "rotateY(0deg)"
                            : "rotateY(0deg)",
                        transition: isFlipping
                          ? "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
                          : "transform 0.3s ease-out",
                        boxShadow:
                          isFlipping && flipDirection === "prev"
                            ? "20px 0 40px rgba(0, 0, 0, 0.4), inset 2px 0 0 rgba(0, 0, 0, 0.2)"
                            : "8px 0 20px rgba(0, 0, 0, 0.2), inset 1px 0 0 rgba(0, 0, 0, 0.05)",
                        transformOrigin: "left center",
                        zIndex: isFlipping && flipDirection === "prev" ? 3 : 2,
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <Page
                        pageNumber={rightPage}
                        height={pageHeight}
                        scale={dpr}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        renderMode="canvas"
                      />
                      <div
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-50"
                        style={{ pointerEvents: "none" }}
                      />
                    </div>
                  )}
                </div>
              </Document>
            )}
          </div>
        </div>

        <button
          onClick={next}
          disabled={
            isFlipping ||
            !numPages ||
            leftPage >= lastLeftPage(numPages, showCover)
          }
          className="flex-shrink-0 rounded-full bg-white/20 backdrop-blur-sm p-4 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-white shadow-lg border border-white/20 hover:scale-110"
          style={{
            width: "60px",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
          aria-label="Next page"
        >
          <FontAwesomeIcon icon={faChevronRight} size="lg" />
        </button>
      </div>

      <div
        className="flex items-center justify-center gap-1 flex-shrink-0 w-full mt-2"
        style={{
          zIndex: 100,
          padding: "6px 12px",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
        }}
      >
        <div
          className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-xs font-medium"
          style={{ minWidth: "50px", textAlign: "center" }}
        >
          {numPages
            ? `${
                singlePageMode ? leftPage : rightPage ? rightPage : leftPage
              }/${numPages}`
            : "0/0"}
        </div>

        <div
          style={{
            width: "1px",
            height: "20px",
            backgroundColor: "#e5e7eb",
            margin: "0 2px",
          }}
        />

        <button
          onClick={() => setShowThumbnails(false)}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="List view"
          style={{ color: "#374151" }}
        >
          <List size={16} />
        </button>

        <button
          onClick={() => setShowThumbnails(true)}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Grid view"
          style={{ color: "#374151" }}
        >
          <Grid3x3 size={16} />
        </button>

        <div
          style={{
            width: "1px",
            height: "20px",
            backgroundColor: "#e5e7eb",
            margin: "0 2px",
          }}
        />

        <button
          onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Zoom out"
          style={{ color: "#374151" }}
        >
          <ZoomOut size={16} />
        </button>

        <button
          onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Zoom in"
          style={{ color: "#374151" }}
        >
          <ZoomIn size={16} />
        </button>

        <button
          onClick={() => {
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen();
              setIsFullscreen(true);
            } else {
              document.exitFullscreen();
              setIsFullscreen(false);
            }
          }}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Fullscreen"
          style={{ color: "#374151" }}
        >
          <Maximize size={16} />
        </button>

        <button
          onClick={async () => {
            if (navigator.share) {
              try {
                await navigator.share({
                  title: "Journal",
                  text: "Check out this journal",
                  url: window.location.href,
                });
              } catch (err) {
                console.log("Error sharing:", err);
              }
            } else {
              navigator.clipboard.writeText(window.location.href);
              alert("Link copied to clipboard!");
            }
          }}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Share"
          style={{ color: "#374151" }}
        >
          <Share2 size={16} />
        </button>

        <div className="relative more-options-menu">
          <button
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className="p-1.5 rounded hover:bg-gray-100 transition-colors"
            title="More options"
            style={{ color: "#374151" }}
          >
            <MoreVertical size={16} />
          </button>

          {showMoreMenu && (
            <div
              className="absolute bottom-full right-0 mb-2 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[200px] z-50"
              style={{
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
              }}
            >
              <button
                onClick={() => {
                  if (file) {
                    const link = document.createElement("a");
                    link.href = file;
                    link.download = "journal.pdf";
                    link.target = "_blank";
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }
                  setShowMoreMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm text-gray-700"
              >
                <Download size={18} />
                <span>Download PDF File</span>
              </button>

              <button
                onClick={() => {
                  setSinglePageMode(!singlePageMode);
                  setShowMoreMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm text-gray-700"
              >
                <FileText size={18} />
                <span>
                  {singlePageMode ? "Two Page Mode" : "Single Page Mode"}
                </span>
              </button>

              <button
                onClick={() => {
                  setLeftPage(showCover ? 1 : 2);
                  setShowMoreMenu(false);
                }}
                disabled={
                  isFlipping ||
                  (showCover && leftPage === 1) ||
                  (!showCover && leftPage <= 2)
                }
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronsLeft size={18} />
                <span>Goto First Page</span>
              </button>

              <button
                onClick={() => {
                  if (numPages) {
                    const lastPage = lastLeftPage(numPages, showCover);
                    setLeftPage(lastPage);
                  }
                  setShowMoreMenu(false);
                }}
                disabled={
                  isFlipping ||
                  !numPages ||
                  leftPage >= lastLeftPage(numPages || 1, showCover)
                }
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronsRight size={18} />
                <span>Goto Last Page</span>
              </button>

              <button
                onClick={() => {
                  setSoundEnabled(!soundEnabled);
                  setShowMoreMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm text-gray-700"
              >
                {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                <span>Turn {soundEnabled ? "off" : "on"} Sound</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}