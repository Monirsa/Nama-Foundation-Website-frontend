"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { apiClient } from "@/lib/api-client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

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

const Document = dynamic(() => import("react-pdf").then((m) => m.Document), {
  ssr: false,
});

const Page = dynamic(() => import("react-pdf").then((m) => m.Page), {
  ssr: false,
});

const API_URL =
  (process.env.NEXT_PUBLIC_BACK_END || "https://api.namafoundation.org").replace(
    /\/api\/v\d+\/?$/,
    ""
  ); // file URLs use the server root, not /api/v1

const formatFileUrl = (path) => {
  if (!path) return null;

  if (path.startsWith("http")) return path;
  if (path.startsWith("/storage")) return `${API_URL}${path}`;

  return `${API_URL}/storage/${path}`;
};

const makePdfProxyUrl = (url) => {
  if (!url || typeof window === "undefined") return null;

  const originalUrl = url.startsWith("http")
    ? url
    : `${window.location.origin}${url}`;

  return `/api/pdf-proxy?url=${encodeURIComponent(originalUrl)}`;
};

export default function JournalShowcaseFlipbook() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [open, setOpen] = useState(false);
  const [activePdf, setActivePdf] = useState(null);
  const [originalPdf, setOriginalPdf] = useState(null);
  const [pdfReady, setPdfReady] = useState(false);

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
            const status = String(journal.status || "").toLowerCase().trim();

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
              formatFileUrl(journal.cover_image_url || journal.cover_image) ||
              "/img/default-cover.jpg",

            pdfUrl: formatFileUrl(
              journal.journal_pdf_url ||
                journal.pdf_url ||
                journal.pdf ||
                journal.journal_pdf
            ),

            description: journal.description || journal.excerpt || "",
            publicationDate: journal.publication_date || journal.published_at,
            category: journal.category || "",
            sortOrder: Number(journal.sort_order || 0),

            resourceType: (
              journal.resource_type ||
              journal.resourceType ||
              journal.type ||
              journal.category_type ||
              journal.report_type ||
              journal.category ||
              journal.title ||
              "digital_resource"
            )
              .toString()
              .toLowerCase()
              .trim()
              .replace(/-/g, "_")
              .replace(/\s+/g, "_"),
          }))
          .sort((a, b) => {
            if (a.sortOrder !== b.sortOrder) {
              return a.sortOrder - b.sortOrder;
            }

            return (
              new Date(b.publicationDate || 0) -
              new Date(a.publicationDate || 0)
            );
          });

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

  useEffect(() => {
    let mounted = true;

    const setupPdfWorker = async () => {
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
            workerUrl = "/pdf.worker.min.mjs";
          }
        }

        if (mounted && workerUrl && typeof workerUrl === "string") {
          pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
          setPdfReady(true);
        } else if (mounted) {
          pdfjs.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.mjs";
          setPdfReady(true);
        }
      } catch (error) {
        console.error("Error loading PDF.js worker:", error);

        if (mounted) {
          setPdfReady(true);
        }
      }
    };

    setupPdfWorker();

    return () => {
      mounted = false;
    };
  }, []);

  const openPdf = (url) => {
    if (!url) return;

    const proxiedUrl = makePdfProxyUrl(url);

    setOriginalPdf(url);
    setActivePdf(proxiedUrl);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);

    setTimeout(() => {
      setActivePdf(null);
      setOriginalPdf(null);
    }, 150);
  };

  return (
    <>
      <section className="ul-breadcrumb ul-section-spacing Resources-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Digital Library</h2>

          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>

            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>

            <li>Digital Library</li>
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
                .resources-library {
                  display: flex;
                  flex-direction: column;
                  gap: clamp(24px, 2.5vw, 38px);
                }

                .resource-card {
                  position: relative;
                  display: grid;
                  grid-template-columns: 230px 1fr;
                  gap: clamp(22px, 3vw, 46px);
                  align-items: center;
                  background: #ffffff;
                  border: 1px solid rgba(18, 18, 53, 0.08);
                  border-radius: 30px;
                  padding: clamp(18px, 2.4vw, 36px);
                  box-shadow: 0 15px 45px rgba(18, 18, 53, 0.08);
                  overflow: hidden;
                  transition: all 0.35s ease;
                }

                .resource-card::before {
                  content: "";
                  position: absolute;
                  inset: 0;
                  background: radial-gradient(
                      circle at top left,
                      rgba(221, 186, 58, 0.18),
                      transparent 34%
                    ),
                    linear-gradient(
                      135deg,
                      rgba(18, 18, 53, 0.035),
                      transparent 55%
                    );
                  pointer-events: none;
                }

                .resource-card::after {
                  content: "";
                  position: absolute;
                  right: -70px;
                  bottom: -70px;
                  width: 180px;
                  height: 180px;
                  border-radius: 50%;
                  border: 30px solid rgba(221, 186, 58, 0.1);
                  pointer-events: none;
                }

                .resource-card:hover {
                  transform: translateY(-6px);
                  box-shadow: 0 24px 65px rgba(18, 18, 53, 0.14);
                  border-color: rgba(221, 186, 58, 0.35);
                }

                .resource-cover {
                  position: relative;
                  width: 100%;
                  aspect-ratio: 3 / 4;
                  border-radius: 22px;
                  overflow: hidden;
                  background: #f5f5f5;
                  box-shadow: 0 15px 35px rgba(18, 18, 53, 0.18);
                  cursor: pointer;
                  z-index: 1;
                }

                .resource-cover img {
                  transition: transform 0.45s ease;
                }

                .resource-card:hover .resource-cover img {
                  transform: scale(1.04);
                }

                .resource-content {
                  position: relative;
                  z-index: 1;
                }

                .resource-badge {
                  display: inline-flex;
                  align-items: center;
                  gap: 8px;
                  margin-bottom: 16px;
                  padding: 8px 17px;
                  border-radius: 999px;
                  background: rgba(221, 186, 58, 0.18);
                  color: #121235;
                  font-size: 13px;
                  font-weight: 800;
                  text-transform: uppercase;
                  letter-spacing: 0.04em;
                }

                .resource-title {
                  font-family: var(--font-quicksand), var(--font-primary),
                    sans-serif;
                  color: #121235;
                  font-size: clamp(25px, 2.6vw, 42px);
                  font-weight: 900;
                  line-height: 1.18;
                  margin-bottom: 14px;
                }

                .resource-desc {
                  color: #555;
                  font-size: clamp(15px, 1vw, 17px);
                  line-height: 1.8;
                  max-width: 800px;
                  margin-bottom: 24px;
                }

                .resource-meta {
                  display: flex;
                  flex-wrap: wrap;
                  gap: 10px;
                  margin-bottom: 24px;
                }

                .resource-meta-item {
                  padding: 7px 14px;
                  border-radius: 999px;
                  background: rgba(18, 18, 53, 0.06);
                  color: #121235;
                  font-size: 13px;
                  font-weight: 700;
                }

                .resource-actions {
                  display: flex;
                  flex-wrap: wrap;
                  gap: 12px;
                  align-items: center;
                }

                .resource-btn {
                  border: none;
                  border-radius: 999px;
                  background: #121235;
                  color: #fff;
                  padding: 13px 28px;
                  font-weight: 800;
                  transition: all 0.3s ease;
                  box-shadow: 0 10px 24px rgba(18, 18, 53, 0.18);
                }

                .resource-btn:hover {
                  background: #ddba3a;
                  color: #121235;
                  transform: translateY(-2px);
                }

                .resource-download {
                  color: #121235;
                  font-weight: 800;
                  text-decoration: none;
                  transition: all 0.3s ease;
                }

                .resource-download:hover {
                  color: #ddba3a;
                }

                @media screen and (max-width: 991px) {
                  .resource-card {
                    grid-template-columns: 190px 1fr;
                  }
                }

                @media screen and (max-width: 767px) {
                  .resource-card {
                    grid-template-columns: 1fr;
                    text-align: center;
                  }

                  .resource-cover {
                    max-width: 235px;
                    margin: 0 auto;
                  }

                  .resource-meta,
                  .resource-actions {
                    justify-content: center;
                  }
                }

                @media screen and (max-width: 480px) {
                  .resource-card {
                    border-radius: 24px;
                    padding: 18px;
                  }

                  .resource-cover {
                    max-width: 210px;
                  }

                  .resource-title {
                    font-size: 24px;
                  }
                }
              `}</style>

              <ResourceLibrary items={items} openPdf={openPdf} />
            </>
          )}
        </div>

        {open && activePdf && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-800"
            onClick={close}
            style={{ padding: 0 }}
          >
            <div
              className="relative overflow-hidden bg-gray-800 w-full h-full"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "flex",
                flexDirection: "column",
              }}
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
                file={activePdf}
                originalFile={originalPdf}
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

function ResourceLibrary({ items, openPdf }) {
  const cleanText = (text) =>
    String(text || "")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const getLabel = (item) => {
    const text = `${item.resourceType} ${item.category} ${item.title}`
      .toLowerCase()
      .trim();

    if (text.includes("impact") || text.includes("report")) {
      return "Impact Report";
    }

    if (text.includes("insight")) {
      return "NAMA Insight";
    }

    return "Digital Resource";
  };

  const getYear = (date) => {
    if (!date) return null;

    const year = new Date(date).getFullYear();

    return Number.isNaN(year) ? null : year;
  };

  return (
    <div className="resources-library">
      {items.map((it, index) => {
        const description =
          cleanText(it.description) ||
          "Explore this publication from NAMA Foundation’s digital library.";

        const year = getYear(it.publicationDate);
        const label = getLabel(it);

        return (
          <div key={it.id || it.pdfUrl || index} className="resource-card">
            <div
              className="resource-cover"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openPdf(it.pdfUrl);
              }}
            >
              <Image
                src={it.coverSrc}
                alt={it.title}
                fill
                sizes="(max-width: 768px) 235px, 230px"
                style={{ objectFit: "cover" }}
                unoptimized={it.coverSrc?.startsWith("http") || false}
              />
            </div>

            <div className="resource-content">
              <span className="resource-badge">{label}</span>

              <h3 className="resource-title">{it.title}</h3>

              <p className="resource-desc">{description}</p>

              <div className="resource-meta">
                {year && <span className="resource-meta-item">{year}</span>}

                {it.category && (
                  <span className="resource-meta-item">{it.category}</span>
                )}
              </div>

              <div className="resource-actions">
                <button
                  className="resource-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openPdf(it.pdfUrl);
                  }}
                >
                  Read Publication
                </button>

                {it.pdfUrl && (
                  <a
                    href={it.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-download"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Open PDF
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const PDF_OPTIONS = {
  httpHeaders: {},
  withCredentials: false,
  cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/",
  cMapPacked: true,
  standardFontDataUrl:
    "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/",
};

function TwoPageSpread({
  file,
  originalFile,
  height,
  showCover = true,
  pdfReady = true,
}) {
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

  const wrapRef = useRef(null);
  const dragX = useRef(null);
  const panStartPos = useRef({ x: 0, y: 0 });
  const panCurrentPos = useRef({ x: 0, y: 0 });
  const isPanning = useRef(false);

  const [wrap, setWrap] = useState({ w: 0, h: 0 });

  const pdfOptions = PDF_OPTIONS;
  const isZoomedIn = zoom > 1;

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

  const lastLeftPage = (total, cover) => {
    if (cover) {
      return total <= 1 ? 1 : total % 2 === 0 ? total - 1 : total;
    }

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

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [numPages, leftPage, isFlipping, singlePageMode]);

  useEffect(() => {
    const recalc = () => {
      if (!wrapRef.current) return;

      const r = wrapRef.current.getBoundingClientRect();

      setWrap({
        w: r.width,
        h: r.height,
      });
    };

    recalc();

    window.addEventListener("resize", recalc);

    return () => window.removeEventListener("resize", recalc);
  }, []);

  useEffect(() => {
    if (zoom <= 1) {
      setPanPosition({ x: 0, y: 0 });
    }
  }, [zoom]);

  const handlePanStart = (e) => {
    if (!isZoomedIn) {
      dragX.current = e.touches?.[0]?.clientX ?? e.clientX ?? null;
      return;
    }

    isPanning.current = true;
    setIsDragging(true);

    const clientX = e.touches?.[0]?.clientX ?? e.clientX ?? 0;
    const clientY = e.touches?.[0]?.clientY ?? e.clientY ?? 0;

    panStartPos.current = {
      x: clientX,
      y: clientY,
    };

    panCurrentPos.current = {
      x: panPosition.x,
      y: panPosition.y,
    };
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

    if (Math.abs(dx) > 40) {
      dx < 0 ? next() : prev();
    }
  };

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
      style={{
        position: "relative",
        padding: "20px",
        minHeight: 0,
      }}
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
          style={{
            minHeight: 0,
            overflow: "hidden",
          }}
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
          style={{
            minWidth: "50px",
            textAlign: "center",
          }}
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
                  url: originalFile || file,
                });
              } catch (err) {
                console.log("Error sharing:", err);
              }
            } else {
              navigator.clipboard.writeText(originalFile || file);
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
                  const downloadUrl = originalFile || file;

                  if (downloadUrl) {
                    const link = document.createElement("a");

                    link.href = downloadUrl;
                    link.download = "journal.pdf";
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";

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