'use client';

import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import ResumeLoader from './ResumeLoader';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

export default function PdfDocument({ url }: { url: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pages, setPages] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const loading = !ready && !failed;

  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  const error = (
    <p className="resume-status" role="alert">
      Could not display the resume.{' '}
      <a href={url} target="_blank" rel="noopener noreferrer">
        Open the PDF ↗
      </a>
    </p>
  );

  return (
    <div
      ref={container}
      className="resume-document"
      aria-label="Abhishek Singh’s resume"
      aria-busy={loading}
    >
      {loading && <ResumeLoader />}
      <div
        className={loading ? 'resume-pdf-pending' : undefined}
        aria-hidden={loading || undefined}
      >
        {width > 0 && (
          <Document
            suspense={false}
            file={url}
            onLoadSuccess={({ numPages }) => setPages(numPages)}
            loading={null}
            onLoadError={() => setFailed(true)}
            onSourceError={() => setFailed(true)}
            error={error}
            externalLinkTarget="_blank"
            externalLinkRel="noopener noreferrer"
          >
            {Array.from({ length: pages }, (_, index) => (
              <Page
                key={index + 1}
                pageNumber={index + 1}
                width={width}
                loading={index === 0 ? null : <ResumeLoader />}
                onRenderSuccess={index === 0 ? () => setReady(true) : undefined}
                onLoadError={() => setFailed(true)}
                onRenderError={() => setFailed(true)}
                error={error}
              />
            ))}
          </Document>
        )}
      </div>
    </div>
  );
}
