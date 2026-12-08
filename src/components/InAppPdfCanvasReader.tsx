import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Loader2, ExternalLink } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

interface InAppPdfCanvasReaderProps {
  pdfUrl: string;
  fallbackIframeUrl: string;
  title: string;
}

interface PageCanvasProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  scale: number;
  onVisible: (pageNum: number) => void;
}

const PdfPageCanvas: React.FC<PageCanvasProps> = ({ pdfDoc, pageNumber, scale, onVisible }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [renderedKey, setRenderedKey] = useState<string>('');
  const [isVisible, setIsVisible] = useState(pageNumber <= 2);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            onVisible(pageNumber);
          }
        }
      },
      { rootMargin: '600px 0px', threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [pageNumber, onVisible]);

  useEffect(() => {
    if (!isVisible) return;
    const key = `${pageNumber}-${scale}`;
    if (renderedKey === key) return;
    let cancelled = false;

    (async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;
        const viewport = page.getViewport({ scale });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        await page.render({ canvasContext: ctx, canvas, viewport }).promise;
        if (!cancelled) setRenderedKey(key);
      } catch {
        // Ignore cancelled render task
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isVisible, pdfDoc, pageNumber, scale, renderedKey]);

  return (
    <div
      ref={containerRef}
      id={`pdf-page-${pageNumber}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '16px',
        minHeight: '320px'
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          background: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          maxWidth: '100%',
          height: 'auto'
        }}
      />
      <span style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '6px', fontWeight: 700 }}>
        Page {pageNumber}
      </span>
    </div>
  );
};

export const InAppPdfCanvasReader: React.FC<InAppPdfCanvasReaderProps> = ({
  pdfUrl,
  fallbackIframeUrl,
  title
}) => {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [scale, setScale] = useState<number>(() => (typeof window !== 'undefined' && window.innerWidth < 640 ? 0.85 : 1.25));
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [useFallback, setUseFallback] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    let activeTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    setLoading(true);
    setError(null);
    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);
    setUseFallback(false);

    (async () => {
      try {
        activeTask = pdfjsLib.getDocument({
          url: pdfUrl,
          disableAutoFetch: true,
          disableStream: false
        });
        const doc = await activeTask.promise;
        if (cancelled) {
          doc.cleanup();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      } catch (err: any) {
        if (!cancelled) {
          setError(err?.message || 'Unable to load PDF directly');
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      if (activeTask) activeTask.destroy().catch(() => {});
    };
  }, [pdfUrl]);

  const scrollToPage = (p: number) => {
    const target = Math.max(1, Math.min(numPages, p));
    setCurrentPage(target);
    document.getElementById(`pdf-page-${target}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (useFallback || error) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {error && (
          <div style={{
            padding: '6px 14px',
            background: 'rgba(245, 158, 11, 0.12)',
            borderBottom: '1px solid rgba(245, 158, 11, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.78rem',
            color: '#fbbf24',
            fontWeight: 700
          }}>
            <span>Showing embedded fallback viewer</span>
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#38bdf8', textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              Open PDF <ExternalLink size={12} />
            </a>
          </div>
        )}
        <iframe
          src={fallbackIframeUrl}
          title={title}
          style={{ flex: 1, width: '100%', height: '100%', border: 'none', background: 'var(--bg-primary)' }}
          allow="autoplay"
        />
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
      {/* Reader Control Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        padding: '6px 14px',
        background: '#1e293b',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        color: '#f8fafc',
        fontSize: '0.8rem',
        fontWeight: 700
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            onClick={() => scrollToPage(currentPage - 1)}
            disabled={currentPage <= 1 || !numPages}
            style={{ background: '#334155', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
          >
            <ChevronLeft size={15} />
          </button>
          <span>
            {numPages > 0 ? `Page ${currentPage} / ${numPages}` : 'Loading PDF...'}
          </span>
          <button
            type="button"
            onClick={() => scrollToPage(currentPage + 1)}
            disabled={currentPage >= numPages || !numPages}
            style={{ background: '#334155', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
          >
            <ChevronRight size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.6, +(s - 0.15).toFixed(2)))}
            style={{ background: '#334155', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
            title="Zoom Out"
          >
            <ZoomOut size={14} />
          </button>
          <span style={{ minWidth: '44px', textAlign: 'center' }}>{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2.2, +(s + 0.15).toFixed(2)))}
            style={{ background: '#334155', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
            title="Zoom In"
          >
            <ZoomIn size={14} />
          </button>
          <button
            type="button"
            onClick={() => setUseFallback(true)}
            style={{ background: 'rgba(255,255,255,0.08)', color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', fontSize: '0.72rem', fontWeight: 700 }}
          >
            Drive View
          </button>
        </div>
      </div>

      {/* Scrollable Canvas Pages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 10px' }}>
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 16px', color: '#cbd5e1', gap: '10px' }}>
            <Loader2 size={28} className="animate-spin" color="#38bdf8" />
            <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Rendering PDF from Google Drive...</span>
          </div>
        )}
        {pdfDoc && Array.from({ length: numPages }, (_, idx) => (
          <PdfPageCanvas
            key={idx + 1}
            pdfDoc={pdfDoc}
            pageNumber={idx + 1}
            scale={scale}
            onVisible={setCurrentPage}
          />
        ))}
      </div>
    </div>
  );
};
