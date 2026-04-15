import LoadingSpinner from "./ui/LoadingSpinner";

const SECTION_ICONS = {
  "Executive Summary": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  "Operational Focus": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  "Immediate Actions": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
};

export default function Reports({ report, loading }) {
  if (loading || !report) return <LoadingSpinner />;

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Intelligence Reports</h1>
            <p>Executive summary and operational recommendations from the current threat landscape</p>
          </div>
          <div className="header-chip">Executive Pack Generated</div>
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Sections: {report.sections.length}</div>
          <div className="header-meta-item">Updated: {new Date(report.generated_at).toLocaleTimeString()}</div>
        </div>
      </div>

      <div className="report-timestamp">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        Generated: {new Date(report.generated_at).toLocaleString()}
      </div>

      <div className="report-sections">
        {report.sections.map((section) => (
          <div key={section.title} className="report-card scan-line-hover">
            <div className="report-eyebrow">Intelligence Report</div>
            <h4>
              {SECTION_ICONS[section.title] && (
                <span className="report-icon">
                  {SECTION_ICONS[section.title]}
                </span>
              )}
              {section.title}
            </h4>
            <p>{section.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
