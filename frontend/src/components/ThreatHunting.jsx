import RiskGauge from "./ui/RiskGauge";
import LoadingSpinner from "./ui/LoadingSpinner";

export default function ThreatHunting({ hunts, loading }) {
  if (loading) return <LoadingSpinner />;
  const totalIocs = hunts.reduce((sum, hunt) => sum + hunt.matched_iocs.length, 0);

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Threat Hunting</h1>
            <p>Proactive hunt packages generated from observed tactics and indicators</p>
          </div>
          <div className="header-chip">Hunt Engine Ready</div>
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Hunt Packages: {hunts.length}</div>
          <div className="header-meta-item">Mapped IOCs: {totalIocs}</div>
          <div className="header-meta-item">Analyst Workflow: Proactive</div>
        </div>
      </div>

      {hunts.length === 0 ? (
        <div className="empty-state">No hunt packages available yet.</div>
      ) : (
        <div className="hunt-grid">
          {hunts.map((hunt) => (
            <div key={hunt.name} className="hunt-card">
              <h4>{hunt.name}</h4>
              <p className="hunt-desc">{hunt.description}</p>

              <div className="hunt-stats">
                <div className="hunt-stat">
                  <span className="hs-value">{hunt.matched_threat_ids.length}</span>
                  <span className="hs-label">Matched Threats</span>
                </div>
                <div className="hunt-stat">
                  <span className="hs-value">{hunt.matched_iocs.length}</span>
                  <span className="hs-label">IOCs Found</span>
                </div>
                <div style={{ marginLeft: "auto" }}>
                  <RiskGauge
                    score={Math.round(hunt.confidence * 100)}
                    severity={hunt.confidence >= 0.85 ? "high" : hunt.confidence >= 0.7 ? "medium" : "low"}
                    size={56}
                    strokeWidth={4}
                  />
                </div>
              </div>

              {hunt.matched_iocs.length > 0 && (
                <div className="hunt-iocs">
                  {hunt.matched_iocs.map((ioc) => (
                    <span key={ioc} className="ioc-chip">{ioc}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
