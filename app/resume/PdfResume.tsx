'use client';

import dynamic from 'next/dynamic';
import ResumeLoader from './ResumeLoader';

const PdfDocument = dynamic(() => import('./PdfDocument'), {
  ssr: false,
  loading: () => <ResumeLoader />,
});

export default function PdfResume({ url }: { url: string }) {
  return <PdfDocument key={url} url={url} />;
}
