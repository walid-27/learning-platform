import { ChevronLeft, ChevronRight, Maximize, Minimize, MoveHorizontal, ZoomIn, ZoomOut } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { t } from '../../i18n';
import { cn } from '../../lib/format';
import { Skeleton } from '../ui/Skeleton';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];
const MAX_PAGE_WIDTH = 1100;

interface PdfViewerProps {
  url: string;
  onError?: () => void;
}

export default function PdfViewer({ url, onError }: PdfViewerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1); // 1 = fit width
  const [width, setWidth] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [pageInput, setPageInput] = useState('1');

  const options = useMemo(
    () => ({
      cMapUrl: `${import.meta.env.BASE_URL}pdfjs/cmaps/`,
      standardFontDataUrl: `${import.meta.env.BASE_URL}pdfjs/standard_fonts/`,
      // Many course PDFs have slightly broken fonts; pdf.js copes but logs noise.
      verbosity: pdfjs.VerbosityLevel.ERRORS,
    }),
    [],
  );

  // Fit the page to the available width.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const goTo = useCallback(
    (p: number) => {
      if (!numPages) return;
      const next = Math.min(Math.max(1, p), numPages);
      setPage(next);
      setPageInput(String(next));
      scrollRef.current?.scrollTo({ top: 0 });
    },
    [numPages],
  );

  const zoomBy = (dir: 1 | -1) => {
    const i = ZOOM_STEPS.findIndex(z => z >= zoom - 0.001);
    const next = ZOOM_STEPS[Math.min(Math.max(0, (i === -1 ? ZOOM_STEPS.length - 1 : i) + dir), ZOOM_STEPS.length - 1)];
    setZoom(next);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frameRef.current?.requestFullscreen?.();
  };

  // ← / → change page, unless the user is typing somewhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea, select, [contenteditable="true"]') || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(page + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(page - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, page]);

  const fitWidth = Math.min(width - 32, MAX_PAGE_WIDTH);
  const pageWidth = Math.max(200, Math.round(fitWidth * zoom));

  return (
    <div
      ref={frameRef}
      className={cn('flex flex-col overflow-hidden rounded-card border border-line bg-surface-muted', fullscreen ? 'h-dvh rounded-none border-0' : 'h-[75dvh] min-h-105')}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-2 py-1.5 sm:px-3">
        <div className="flex items-center gap-1">
          <button type="button" className="icon-btn size-9" onClick={() => goTo(page - 1)} disabled={page <= 1} aria-label={t.viewer.previousPage} title={t.viewer.previousPage}>
            <ChevronLeft className="size-5 rtl:-scale-x-100" aria-hidden />
          </button>
          <form
            className="flex items-center gap-1.5 text-sm text-ink-muted"
            onSubmit={e => {
              e.preventDefault();
              goTo(Number(pageInput) || page);
            }}
          >
            <label htmlFor="pdf-page" className="sr-only">
              {t.viewer.page}
            </label>
            <input
              id="pdf-page"
              inputMode="numeric"
              value={pageInput}
              onChange={e => setPageInput(e.target.value.replace(/\D/g, ''))}
              onBlur={() => goTo(Number(pageInput) || page)}
              className="h-8 w-12 rounded-lg border border-line bg-surface text-center text-sm text-ink tabular-nums focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
            />
            <span className="tabular-nums">
              {t.viewer.of} {numPages || '…'}
            </span>
          </form>
          <button type="button" className="icon-btn size-9" onClick={() => goTo(page + 1)} disabled={!numPages || page >= numPages} aria-label={t.viewer.nextPage} title={t.viewer.nextPage}>
            <ChevronRight className="size-5 rtl:-scale-x-100" aria-hidden />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button type="button" className="icon-btn size-9" onClick={() => zoomBy(-1)} disabled={zoom <= ZOOM_STEPS[0]} aria-label={t.viewer.zoomOut} title={t.viewer.zoomOut}>
            <ZoomOut className="size-5" aria-hidden />
          </button>
          <span className="w-12 text-center text-sm text-ink-muted tabular-nums" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button type="button" className="icon-btn size-9" onClick={() => zoomBy(1)} disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]} aria-label={t.viewer.zoomIn} title={t.viewer.zoomIn}>
            <ZoomIn className="size-5" aria-hidden />
          </button>
          <button type="button" className="icon-btn hidden size-9 sm:inline-flex" onClick={() => setZoom(1)} aria-label={t.viewer.fitWidth} title={t.viewer.fitWidth}>
            <MoveHorizontal className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            className="icon-btn size-9"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? t.viewer.exitFullscreen : t.viewer.fullscreen}
            title={fullscreen ? t.viewer.exitFullscreen : t.viewer.fullscreen}
          >
            {fullscreen ? <Minimize className="size-5" aria-hidden /> : <Maximize className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Page */}
      <div ref={scrollRef} className="flex-1 overflow-auto p-4">
        <Document
          file={url}
          options={options}
          onLoadSuccess={({ numPages: n }) => {
            setNumPages(n);
            setPage(1);
            setPageInput('1');
          }}
          onLoadError={() => onError?.()}
          loading={<PageSkeleton width={fitWidth} />}
          error={<p className="p-8 text-center text-ink-muted">{t.viewer.error}</p>}
          className="w-fit min-w-full"
        >
          {width > 0 && <Page pageNumber={page} width={pageWidth} loading={<PageSkeleton width={pageWidth} />} />}
        </Document>
      </div>
    </div>
  );
}

function PageSkeleton({ width }: { width: number }) {
  return (
    <div role="status" aria-label={t.viewer.loading} className="mx-auto" style={{ width: Math.max(200, width) }}>
      <Skeleton className="aspect-[1/1.414] w-full rounded-lg bg-surface" />
    </div>
  );
}
