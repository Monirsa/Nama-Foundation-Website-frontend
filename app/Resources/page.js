// app/components/JournalShowcaseFlipbook.jsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// Font Awesome chevrons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

// client-only react-pdf components
const Document = dynamic(() => import('react-pdf').then(m => m.Document), { ssr: false });
const Page     = dynamic(() => import('react-pdf').then(m => m.Page),     { ssr: false });

export default function JournalShowcaseFlipbook() {
  const items = [
    {
      title: 'Impact Report 2018',
      coverSrc: '/img/AEDT1.jpg',
      pdfUrl: '/pdfs/Impact-Report-2018_FA.pdf',
    },
    // add more items here
  ];

  const [open, setOpen] = useState(false);
  const [activePdf, setActivePdf] = useState(null);
  const [pdfReady, setPdfReady] = useState(false);

  // --- Worker setup: load the EXACT worker that matches the API React-PDF resolves ---
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { pdfjs } = await import('react-pdf');

      // Try the worker that is nested under react-pdf (if npm hoisted two versions),
      // then fall back to top-level pdfjs-dist, then to .js variant, finally to /public.
      let workerUrl = null;
      try {
        workerUrl = (await import('react-pdf/node_modules/pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
      } catch (_) {
        try {
          workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
        } catch (_) {
          try {
            workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.js?url')).default;
          } catch (_) {
            workerUrl = '/pdf.worker.min.mjs'; // last resort (make sure it exists if we get here)
          }
        }
      }

      if (mounted) {
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        setPdfReady(true);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const resolvedPdfUrl = useMemo(() => {
    if (!activePdf || typeof window === 'undefined') return null;
    return activePdf.startsWith('http') ? activePdf : `${window.location.origin}${activePdf}`;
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
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const openPdf = (url) => { setActivePdf(url); setOpen(true); };
  const close   = () => { setOpen(false); setTimeout(() => setActivePdf(null), 150); };

  return (
    <section className="w-full">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex items-center gap-6">
          <h2 className="shrink-0 text-2xl font-extrabold tracking-wide text-[#1f2a5a]">
            Our Journals & Impact Reports
          </h2>
          <div className="h-px w-full bg-neutral-300" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((it) => (
            <button
              key={it.title}
              type="button"
              onClick={() => openPdf(it.pdfUrl)}
              className="group rounded-2xl bg-white p-3 text-left shadow-[0_8px_22px_rgba(7,17,55,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(7,17,55,0.12)]"
            >
              <div className="relative overflow-hidden rounded-xl">
                <Image src={it.coverSrc} alt={it.title} width={600} height={800} className="h-auto w-full object-cover" />
              </div>
              <div className="mt-3 text-sm font-semibold text-neutral-800 group-hover:text-[#1f2a5a]">
                {it.title}
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && resolvedPdfUrl && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3" onClick={close}>
          <div
            className="relative overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl"
            style={{ width: bookSize.w, height: bookSize.h }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-50 grid h-10 w-10 place-items-center rounded-full bg-white text-black shadow-md transition hover:scale-105"
            >
              ×
            </button>

            {pdfReady ? (
              <TwoPageSpread file={resolvedPdfUrl} width={bookSize.w} height={bookSize.h} showCover />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-white">Loading…</div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------- Two-page spread (swipe / click / arrows) ---------------- */
function TwoPageSpread({ file, height, showCover = true }) {
  const [numPages, setNumPages] = useState(null);
  const [leftPage, setLeftPage] = useState(1);

  const wrapRef = useRef(null);
  const [wrap, setWrap] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const recalc = () => {
      if (!wrapRef.current) return;
      const r = wrapRef.current.getBoundingClientRect();
      setWrap({ w: r.width, h: r.height });
    };
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, []);

  const lastLeftPage = (total, cover) => {
    if (cover) return total <= 1 ? 1 : (total % 2 === 0 ? total - 1 : total);
    return total % 2 === 0 ? total - 1 : total;
  };
  const next = () => {
    if (!numPages) return;
    const step = showCover && leftPage === 1 ? 1 : 2;
    setLeftPage(p => Math.min(p + step, lastLeftPage(numPages, showCover)));
  };
  const prev = () => {
    if (!numPages) return;
    const step = showCover && leftPage <= 2 ? 1 : 2;
    setLeftPage(p => Math.max(showCover ? 1 : 2, p - step));
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft')  prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [numPages, leftPage]);

  // swipe
  const dragX = useRef(null);
  const onDown = (e) => { dragX.current = (e.touches?.[0]?.clientX ?? e.clientX) ?? null; };
  const onUp   = (e) => {
    if (dragX.current == null) return;
    const x1 = (e.changedTouches?.[0]?.clientX ?? e.clientX) ?? null;
    const dx = (x1 ?? 0) - (dragX.current ?? 0);
    dragX.current = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next() : prev());
  };

  // sizing
  const singleAspect = 0.7071; // A4 portrait w/h
  const spreadAspect = (showCover && leftPage === 1) ? singleAspect : singleAspect * 2;
  const pad = 16, gap = 12;
  const availH = Math.max(200, (wrap.h || height) - pad * 2);
  const availW = Math.max(200, (wrap.w || 800) - pad * 2 - (spreadAspect > singleAspect ? gap : 0));
  const pageHeight = Math.floor(Math.min(availH, availW / spreadAspect));
  const dpr = Math.min((typeof window !== 'undefined' ? window.devicePixelRatio : 1) || 1, 1.5);

  const rightPage = useMemo(() => {
    if (!numPages) return null;
    if (showCover && leftPage === 1) return null;
    return Math.min(leftPage + 1, numPages);
  }, [leftPage, numPages, showCover]);

  return (
    <div className="flex h-full w-full flex-col items-center gap-2 p-2">
      {/* NAV with Font Awesome */}
      <div className="z-40 flex items-center gap-6 text-white">
        <button onClick={prev} className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">
          <FontAwesomeIcon icon={faChevronLeft} />&nbsp;Prev
        </button>
        <span className="text-sm text-white/70">Swipe or use ← →</span>
        <button onClick={next} className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">
          Next&nbsp;<FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <div
        ref={wrapRef}
        className="relative mx-auto flex grow items-center justify-center rounded-md bg-black/10 p-2"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onTouchStart={onDown}
        onTouchEnd={onUp}
        style={{ width: '100%', height: `calc(${height}px - 70px)`, touchAction: 'none', userSelect: 'none' }}
      >
        {/* edge click zones */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-0 top-0 z-30 h-full w-[18%] bg-transparent"
        />
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-0 top-0 z-30 h-full w-[18%] bg-transparent"
        />

        <Document
          file={file}
          onLoadSuccess={({ numPages }) => {
            setNumPages(numPages);
            setLeftPage(showCover ? 1 : 2);
          }}
          onLoadError={(e) => console.error('PDF error', e)}
          loading={<div className="p-8 text-white">Parsing PDF…</div>}
          error={<div className="p-8 text-red-300">Failed to load PDF.</div>}
          crossOrigin="anonymous"
        >
          <div className="flex items-center justify-center gap-3">
            {numPages && leftPage <= numPages && (
              <div
                className="bg-white shadow-sm"
                onPointerDown={onDown}
                onPointerUp={onUp}
                onTouchStart={onDown}
                onTouchEnd={onUp}
              >
                <Page
                  pageNumber={leftPage}
                  height={pageHeight}
                  scale={dpr}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  renderMode="canvas"
                />
              </div>
            )}
            {rightPage && (
              <div
                className="bg-white shadow-sm"
                onPointerDown={onDown}
                onPointerUp={onUp}
                onTouchStart={onDown}
                onTouchEnd={onUp}
              >
                <Page
                  pageNumber={rightPage}
                  height={pageHeight}
                  scale={dpr}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  renderMode="canvas"
                />
              </div>
            )}
          </div>
        </Document>
      </div>
    </div>
  );
}
