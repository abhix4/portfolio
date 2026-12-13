export default function ResumeLoader() {
  return (
    <div className="resume-loader" role="status">
      <span className="sr-only">Loading resume…</span>
      <div className="resume-skeleton" aria-hidden="true">
        <div className="resume-skeleton-header">
          <div className="resume-skeleton-name" />
          <div className="resume-skeleton-contact" />
        </div>
        {[5, 4, 3, 3].map((lines, section) => (
          <div className="resume-skeleton-section" key={section}>
            <div className="resume-skeleton-heading" />
            {Array.from({ length: lines }, (_, line) => (
              <div className="resume-skeleton-line" key={line} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
