import BarChart from "./ui/BarChart";
import LoadingSpinner from "./ui/LoadingSpinner";

export default function Compliance({ compliance, loading }) {
  if (loading || !compliance) return <LoadingSpinner />;

  const frameworkData = Object.entries(compliance.frameworks).map(([label, value]) => ({
    label,
    value,
    tone: "cyan",
  }));

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Compliance & Regulation</h1>
            <p>Framework control mappings and defensive gap analysis from the active threat feed</p>
          </div>
          <div className="header-chip">Control Lens Active</div>
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Frameworks: {frameworkData.length}</div>
          <div className="header-meta-item">Recent Gaps: {compliance.recent_gaps.length}</div>
        </div>
      </div>

      <div className="compliance-grid">
        <div className="card">
          <div className="card-header">
            <div className="eyebrow">Framework Coverage</div>
            <h3>Control Mappings</h3>
          </div>
          <BarChart data={frameworkData} />
        </div>

        <div className="card">
          <div className="card-header">
            <div className="eyebrow">Gap Analysis</div>
            <h3>Identified Gaps</h3>
          </div>
          <div className="gap-list">
            {compliance.recent_gaps.map((gap) => (
              <div key={gap} className="gap-card">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <p>{gap}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
