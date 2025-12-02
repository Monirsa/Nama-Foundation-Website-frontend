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

        // Fetch all journals with pagination support
        let allJournals = [];
        let currentPage = 1;
        let hasMorePages = true;

        while (hasMorePages) {
          const response = await apiClient.get(`/journals?page=${currentPage}`);

          console.log(`Fetched page ${currentPage}:`, response);

          // Handle the response structure: { success: true, data: { data: [...], ... } }
          if (response?.success && response?.data) {
            const journals = Array.isArray(response.data.data)
              ? response.data.data
              : [];

            allJournals = [...allJournals, ...journals];

            // Check if there are more pages
            const totalPages = response.data.last_page || 1;
            hasMorePages = currentPage < totalPages;
            currentPage++;
          } else {
            hasMorePages = false;
          }
        }

        console.log("All journals fetched:", allJournals);
        console.log("Total journals:", allJournals.length);

        // Map API response to items format
        const mappedItems = allJournals
          .filter((journal) => {
            // Case-insensitive status check and check for PDF URL
            const status = (journal.status || "").toLowerCase().trim();
            const hasPdf =
              journal.journal_pdf_url || journal.pdf_url || journal.pdf;

            console.log("Journal filter check:", {
              id: journal.id,
              title: journal.title,
              status: journal.status,
              normalizedStatus: status,
              hasPdf: !!hasPdf,
              pdfUrl: journal.journal_pdf_url || journal.pdf_url || journal.pdf,
            });

            return status === "published" && hasPdf;
          })
          .map((journal) => ({
            title: journal.title || "Untitled Journal",
            coverSrc:
              journal.cover_image_url ||
              journal.cover_image ||
              "/img/default-cover.jpg",
            pdfUrl: journal.journal_pdf_url || journal.pdf_url || journal.pdf,
            description: journal.description || journal.excerpt || "",
            publicationDate: journal.publication_date || journal.published_at,
            category: journal.category || "",
          }));

        console.log("Mapped items:", mappedItems);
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

  const [open, setOpen] = useState(false);
  const [activePdf, setActivePdf] = useState(null);
  const [pdfReady, setPdfReady] = useState(false);

  // --- Worker setup: load the EXACT worker that matches the API React-PDF resolves ---
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { pdfjs } = await import("react-pdf");

        // Try the worker that is nested under react-pdf (if npm hoisted two versions),
        // then fall back to top-level pdfjs-dist, then to /public, finally to CDN.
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
            // Try public folder worker (no try-catch needed for static path)
            if (typeof window !== "undefined") {
              workerUrl = "/pdf.worker.min.mjs";
            } else {
              // Use CDN as fallback for SSR
              workerUrl =
                "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.mjs";
            }
          }
        }

        if (mounted && workerUrl && typeof workerUrl === "string") {
          pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
          console.log("PDF.js worker loaded:", workerUrl);
          setPdfReady(true);
        } else if (mounted) {
          // Fallback to CDN if workerUrl is invalid
          const fallbackWorker =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.mjs";
          pdfjs.GlobalWorkerOptions.workerSrc = fallbackWorker;
          console.log("PDF.js worker loaded (fallback):", fallbackWorker);
          setPdfReady(true);
        }
      } catch (error) {
        console.error("Error loading PDF.js worker:", error);
        // Set ready anyway - the Document component will handle errors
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
    // For S3 URLs, use them directly - they should have CORS configured
    const url = activePdf.startsWith("http")
      ? activePdf
      : `${window.location.origin}${activePdf}`;
    console.log("Resolved PDF URL (S3):", url);

    // If it's an S3 URL, ensure it's properly formatted
    if (url.includes("s3.amazonaws.com") || url.includes("s3.")) {
      console.log("Detected S3 URL, will load with CORS");
    }

    return url;
  }, [activePdf]);

  // modal size
  const [bookSize, setBookSize] = useState({ w: 1100, h: 700 });
  useEffect(() => {
    const calc = () => {
      const vw = Math.min(window.innerWidth, 1600);
      const vh = window.innerHeight;
      const w = Math.max(720, Math.min(vw * 0.92, 1400));
      const h = Math.max(460, Math.min(vh * 0.84, (w / 16) * 10));
      setBookSize({ w: Math.floor(w), h: Math.floor(h) });
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const openPdf = (url) => {
    if (!url) {
      console.error("No PDF URL provided");
      return;
    }
    console.log("Opening PDF:", url);
    setActivePdf(url);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setTimeout(() => setActivePdf(null), 150);
  };

  return (
    <>
      <section className="ul-breadcrumb ul-section-spacing">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Resources </h2>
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
          <div className="ul-section-heading">
            <div className="left">
              <div className="ul-section-sub-title">Our Resources</div>
              <h2 className="ul-section-title">
                Our Journals & Impact Reports
              </h2>
            </div>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-neutral-600">Loading journals...</div>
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
                No journals available at the moment.
              </div>
            </div>
          )}

          {!loading && !error && items.length > 0 && (
            <>
              <style jsx>{`
                .journal-cover-wrapper {
                  position: relative;
                  perspective: 1000px;
                  margin-bottom: clamp(30px, 3.15vw, 60px);
                }
                .journal-cover {
                  position: relative;
                  background: var(--white);
                  border-radius: clamp(12px, 1.26vw, 24px);
                  overflow: hidden;
                  box-shadow: 0px 8px 30px rgba(0, 0, 0, 0.12);
                  transition: all 0.4s ease;
                  cursor: pointer;
                  transform-style: preserve-3d;
                  aspect-ratio: 3/4;
                  display: flex;
                  flex-direction: column;
                }
                .journal-cover:hover {
                  transform: translateY(-8px) rotateY(-2deg);
                  box-shadow: 0px 16px 50px rgba(0, 0, 0, 0.2);
                }
                .journal-cover:nth-child(even):hover {
                  transform: translateY(-8px) rotateY(2deg);
                }
                .journal-cover-img {
                  position: relative;
                  width: 100%;
                  flex: 1;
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
                  transform: scale(1.05);
                }
                .journal-cover-overlay {
                  position: absolute;
                  top: 0;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  background: linear-gradient(
                    to bottom,
                    rgba(0, 0, 0, 0) 0%,
                    rgba(0, 0, 0, 0.3) 100%
                  );
                  pointer-events: none;
                }
                .journal-cover-content {
                  position: absolute;
                  bottom: 0;
                  left: 0;
                  right: 0;
                  padding: clamp(20px, 2.1vw, 40px);
                  background: linear-gradient(
                    to top,
                    rgba(0, 0, 0, 0.8) 0%,
                    rgba(0, 0, 0, 0.4) 70%,
                    transparent 100%
                  );
                  color: var(--white);
                }
                .journal-cover-title {
                  font-weight: 900;
                  font-size: clamp(20px, 2.1vw, 36px);
                  line-height: 1.2;
                  margin-bottom: clamp(8px, 0.84vw, 16px);
                  color: var(--white);
                  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
                  letter-spacing: -0.02em;
                }
                .journal-cover-subtitle {
                  font-size: clamp(12px, 1.05vw, 16px);
                  font-weight: 600;
                  color: rgba(255, 255, 255, 0.9);
                  text-transform: uppercase;
                  letter-spacing: 0.05em;
                  margin-bottom: clamp(4px, 0.42vw, 8px);
                }
                .journal-cover-descr {
                  font-size: clamp(13px, 1.05vw, 15px);
                  color: rgba(255, 255, 255, 0.85);
                  line-height: 1.5;
                  margin-top: clamp(8px, 0.84vw, 12px);
                  display: -webkit-box;
                  -webkit-line-clamp: 2;
                  -webkit-box-orient: vertical;
                  overflow: hidden;
                }
                @media screen and (max-width: 991px) {
                  .journal-cover {
                    aspect-ratio: 3/4;
                  }
                }
              `}</style>
              <div className="row ul-bs-row">
                {items.map((it, index) => (
                  <div
                    key={it.pdfUrl || index}
                    className="col-lg-3 col-md-4 col-sm-6 col-12"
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
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            style={{
                              objectFit: "cover",
                            }}
                            unoptimized={
                              it.coverSrc?.startsWith("http") || false
                            }
                          />
                          <div className="journal-cover-overlay" />
                        </div>
                        <div className="journal-cover-content">
                          <h3 className="journal-cover-title ">{it.title}</h3>
                          {it.description && (
                            <p className="journal-cover-descr">
                              {it.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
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

/* ---------------- Two-page spread (swipe / click / arrows) ---------------- */

// PDF.js options - defined outside component to ensure stable reference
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
  const [flipDirection, setFlipDirection] = useState(null); // 'next' or 'prev'
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [singlePageMode, setSinglePageMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Handle fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Close dropdown when clicking outside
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

  // Use stable PDF options constant (defined outside component)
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
    }, 300); // Halfway through animation, change pages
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
    }, 300); // Halfway through animation, change pages
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [numPages, leftPage]);

  // Pan/drag functionality for zoomed pages
  const panStartPos = useRef({ x: 0, y: 0 });
  const panCurrentPos = useRef({ x: 0, y: 0 });
  const isPanning = useRef(false);

  // Check if content is larger than container (zoomed in)
  const isZoomedIn = zoom > 1;

  const handlePanStart = (e) => {
    if (!isZoomedIn) {
      // If not zoomed, use swipe for page navigation
      dragX.current = e.touches?.[0]?.clientX ?? e.clientX ?? null;
      return;
    }

    // If zoomed, enable panning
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

    // Calculate new position with bounds
    const newX = panCurrentPos.current.x + dx;
    const newY = panCurrentPos.current.y + dy;

    // Get container dimensions and calculate bounds dynamically
    if (wrapRef.current) {
      const container = wrapRef.current.getBoundingClientRect();
      // Estimate page dimensions based on container and zoom
      // The page will be sized to fit the container, then scaled by zoom
      const estimatedPageHeight =
        Math.max(container.height, container.width / spreadAspect) * zoom;
      const estimatedPageWidth = estimatedPageHeight * spreadAspect;

      // Calculate bounds (prevent panning beyond page edges)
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

    // If not panning, check for swipe navigation
    if (dragX.current == null) return;
    const x1 = e.changedTouches?.[0]?.clientX ?? e.clientX ?? null;
    const dx = (x1 ?? 0) - (dragX.current ?? 0);
    dragX.current = null;
    if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
  };

  // Reset pan position when zoom changes
  useEffect(() => {
    if (zoom <= 1) {
      setPanPosition({ x: 0, y: 0 });
    }
  }, [zoom]);

  // swipe (for non-zoomed navigation)
  const dragX = useRef(null);

  // Calculate rightPage first, before it's used in sizing calculations
  const rightPage = useMemo(() => {
    if (!numPages) return null;
    // Single page mode: don't show right page
    if (singlePageMode) return null;
    // Always show two pages side by side (except for cover)
    if (showCover && leftPage === 1) return null;
    // Ensure we always have a right page for two-page spread
    const right = leftPage + 1;
    return right <= numPages ? right : null;
  }, [leftPage, numPages, showCover, singlePageMode]);

  // sizing - use single or two-page spread based on mode
  const singleAspect = 0.7071; // A4 portrait w/h
  const spreadAspect =
    singlePageMode || !rightPage ? singleAspect : singleAspect * 2;
  const pad = 10; // Minimal padding to maximize space
  const gap = 0; // No gap between pages for book effect

  // Calculate available space - use actual container dimensions with fallbacks
  const containerH =
    wrap.h ||
    height ||
    (typeof window !== "undefined" ? window.innerHeight : 800);
  const containerW =
    wrap.w || (typeof window !== "undefined" ? window.innerWidth : 1200);

  // Account for navigation buttons (60px each side) and toolbar height (~50px)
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

  // Calculate page size to fill available space while maintaining aspect ratio
  const heightBasedSize = availH;
  const widthBasedSize = availW / spreadAspect;

  // Use the smaller dimension to ensure pages fit, but maximize the size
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
      {/* Main Content Row: Nav Buttons + Pages */}
      <div
        className="flex flex-1 items-center justify-center gap-4"
        style={{ minHeight: 0 }}
      >
        {/* Left Navigation Button */}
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

        {/* Center Content Area - Pages */}
        <div
          className="flex-1 flex items-center justify-center w-full"
          style={{ minHeight: 0, overflow: "hidden" }}
        >
          {/* PDF Pages Container */}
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
                  console.log("PDF loaded successfully, pages:", numPages);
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
                {/* Book container with 3D effect */}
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
                  {/* Left page (or cover) */}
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
                      onPointerDown={handlePanStart}
                      onPointerMove={handlePanMove}
                      onPointerUp={handlePanEnd}
                      onTouchStart={handlePanStart}
                      onTouchMove={handlePanMove}
                      onTouchEnd={handlePanEnd}
                    >
                      <Page
                        pageNumber={leftPage}
                        height={pageHeight}
                        scale={dpr}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        renderMode="canvas"
                      />
                      {/* Page edge effect */}
                      <div
                        className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-50"
                        style={{ pointerEvents: "none" }}
                      />
                    </div>
                  )}

                  {/* Book spine (center crease) */}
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

                  {/* Right page */}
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
                      onPointerDown={handlePanStart}
                      onPointerMove={handlePanMove}
                      onPointerUp={handlePanEnd}
                      onTouchStart={handlePanStart}
                      onTouchMove={handlePanMove}
                      onTouchEnd={handlePanEnd}
                    >
                      <Page
                        pageNumber={rightPage}
                        height={pageHeight}
                        scale={dpr}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        renderMode="canvas"
                      />
                      {/* Page edge effect */}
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

        {/* Right Navigation Button */}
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

      {/* Bottom Toolbar - Always visible at bottom */}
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
        {/* Page Counter */}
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

        {/* Divider */}
        <div
          style={{
            width: "1px",
            height: "20px",
            backgroundColor: "#e5e7eb",
            margin: "0 2px",
          }}
        />

        {/* List View */}
        <button
          onClick={() => setShowThumbnails(false)}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="List view"
          style={{ color: "#374151" }}
        >
          <List size={16} />
        </button>

        {/* Grid View */}
        <button
          onClick={() => setShowThumbnails(true)}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Grid view"
          style={{ color: "#374151" }}
        >
          <Grid3x3 size={16} />
        </button>

        {/* Divider */}
        <div
          style={{
            width: "1px",
            height: "20px",
            backgroundColor: "#e5e7eb",
            margin: "0 2px",
          }}
        />

        {/* Zoom Out */}
        <button
          onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Zoom out"
          style={{ color: "#374151" }}
        >
          <ZoomOut size={16} />
        </button>

        {/* Zoom In */}
        <button
          onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
          className="p-1.5 rounded hover:bg-gray-100 transition-colors"
          title="Zoom in"
          style={{ color: "#374151" }}
        >
          <ZoomIn size={16} />
        </button>

        {/* Fullscreen */}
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

        {/* Share */}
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
              // Fallback: copy to clipboard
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

        {/* More Options Dropdown */}
        <div className="relative more-options-menu">
          <button
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className="p-1.5 rounded hover:bg-gray-100 transition-colors"
            title="More options"
            style={{ color: "#374151" }}
          >
            <MoreVertical size={16} />
          </button>

          {/* Dropdown Menu */}
          {showMoreMenu && (
            <div
              className="absolute bottom-full right-0 mb-2 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[200px] z-50"
              style={{
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
              }}
            >
              {/* Download PDF File */}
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

              {/* Single Page Mode */}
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

              {/* Goto First Page */}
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

              {/* Goto Last Page */}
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

              {/* Turn on/off Sound */}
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
