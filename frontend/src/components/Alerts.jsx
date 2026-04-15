import { useState } from "react";
import SeverityBadge from "./ui/SeverityBadge";
import ActivityPulse from "./ui/ActivityPulse";
import LoadingSpinner from "./ui/LoadingSpinner";

export default function Alerts({ alerts, loading, onSelect }) {
  const [tab, setTab] = useState("all");

  if (loading) return <LoadingSpinner />;

  const filtered = tab === "all" ? alerts : alerts.filter((a) => a.severity === tab);
  const criticalCount = alerts.filter((alert) => alert.severity === "critical").length;
  const highCount = alerts.filter((alert) => alert.severity === "high").length;

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Alert Center</h1>
            <p>High-confidence events requiring immediate analyst attention</p>
          </div>
          <ActivityPulse type="alert" label={`${alerts.length} Active`} />
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Critical: {criticalCount}</div>
          <div className="header-meta-item">High: {highCount}</div>
          <div className="header-meta-item">Response Queue: {alerts.length}</div>
        </div>
      </div>

      <div className="tab-filter">
        {["all", "critical", "high"].map((t) => (
          <button
            key={t}
            className={`tab-btn ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "all" ? "All Alerts" : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No alerts match the selected filter.</div>
      ) : (
        <div className="alert-grid">
          {filtered.map((alert) => (
            <div
              key={alert.id}
              className={`alert-card ${alert.severity}`}
              onClick={() => onSelect(alert.id)}
            >
              <SeverityBadge severity={alert.severity} />
              <h4>{alert.title}</h4>
              <p>{alert.recommended_action}</p>
              <div className="alert-meta">
                <span>{alert.source_name}</span>
                <span>{alert.source_type.replaceAll("_", " ")}</span>
                <span>{new Date(alert.published_at).toLocaleDateString()}</span>
                <span>{alert.region}</span>
              </div>
              <div className="threat-tags" style={{ marginTop: "0.6rem" }}>
                {alert.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
