import type { Metadata } from 'next';
import PdfResume from './PdfResume';
import './resume.css';

export const metadata: Metadata = {
  title: 'Resume · Abhishek Singh',
  description: 'View and download Abhishek Singh’s software engineer resume.',
};

const resumeUrl = '/abhishek_swe_cv.pdf';

export default function ResumePage() {
  return (
    <main className="resume-page" aria-label="Resume">
      <div className="resume-toolbar">
        <a href={resumeUrl} download>
          Download ↓
        </a>
      </div>
      <PdfResume url={resumeUrl} />
      <noscript>
        <p className="resume-status">
          To view the resume, <a href={resumeUrl}>open the PDF</a>.
        </p>
      </noscript>
    </main>
  );
}
