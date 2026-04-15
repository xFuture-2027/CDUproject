import LoadingSpinner from "./ui/LoadingSpinner";

export default function Integrations({ integrations, loading }) {
  if (loading || !integrations) return <LoadingSpinner />;

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Security Integrations</h1>
            <p>Supported tool integrations and operational recommendations for your security stack</p>
          </div>
          <div className="header-chip">Toolchain Sync Ready</div>
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Connected Tools: {integrations.supported_tools.length}</div>
          <div className="header-meta-item">Playbook Recommendations: {integrations.recommended_actions.length}</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="card-header">
          <div className="eyebrow">Connected Tools</div>
          <h3>Supported Integrations</h3>
        </div>
        <div className="integration-grid">
          {integrations.supported_tools.map((tool) => (
            <div key={tool} className="integration-chip">
              <span className="chip-dot" />
              {tool}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="eyebrow">Operational Guidance</div>
          <h3>Recommended Actions</h3>
        </div>
        <div className="recommendation-list">
          {integrations.recommended_actions.map((action, i) => (
            <div key={i} className="recommendation-item">
              <span className="rec-number">{i + 1}</span>
              <span>{action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
