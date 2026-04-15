import { useState } from "react";
import SeverityBadge from "./ui/SeverityBadge";
import RiskGauge from "./ui/RiskGauge";

export default function ThreatDetail({ threat, onBack, onStatusUpdate }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  if (!threat) return null;

  function copyIOC(ioc, idx) {
    navigator.clipboard.writeText(ioc).catch(() => {});
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  }

  return (
    <div className="page-enter">
      <button className="detail-back" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to Threat Feed
      </button>

      <div className="detail-grid">
        <div className="detail-main">
          <div className="card">
            <div className="card-header">
              <div className="eyebrow">{threat.source_type.replaceAll("_", " ")} — {threat.source_name}</div>
            </div>
            <h2 className="detail-title">{threat.title}</h2>
            <div style={{ display: "flex", gap: "0.8rem", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap" }}>
              <SeverityBadge severity={threat.severity} />
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                {new Date(threat.published_at).toLocaleString()} · {threat.region}
              </span>
            </div>
            <p className="detail-content">{threat.content}</p>

            <div style={{ marginTop: "1.25rem" }}>
              <div className="threat-tags">
                {threat.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
                {threat.tactics.map((t) => (
                  <span key={t} className="tag tactic">{t}</span>
                ))}
                {threat.affected_industries.map((ind) => (
                  <span key={ind} className="tag industry">{ind}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="eyebrow">Recommended Actions</div>
              <h3>Response Guidance</h3>
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
              {threat.recommended_action}
            </p>
          </div>

          {threat.compliance_mappings.length > 0 && (
            <div className="card">
              <div className="card-header">
                <div className="eyebrow">Compliance Impact</div>
                <h3>Framework Mappings</h3>
              </div>
              <div className="threat-tags">
                {threat.compliance_mappings.map((m) => (
                  <span key={m} className="tag">{m}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="detail-sidebar">
          <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}>
            <RiskGauge score={threat.risk_score} severity={threat.severity} size={110} strokeWidth={7} />
            <div style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Confidence: {Math.round(threat.confidence * 100)}%
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="eyebrow">Investigation Status</div>
            </div>
            <select
              className="feed-select"
              style={{ width: "100%" }}
              value={threat.status}
              onChange={(e) => onStatusUpdate(threat.id, e.target.value)}
            >
              <option value="new">New</option>
              <option value="investigating">Investigating</option>
              <option value="monitoring">Monitoring</option>
              <option value="mitigated">Mitigated</option>
            </select>
          </div>

          {threat.iocs.length > 0 && (
            <div className="card">
              <div className="card-header">
                <div className="eyebrow">Indicators of Compromise</div>
                <h3>IOCs ({threat.iocs.length})</h3>
              </div>
              <div className="ioc-list">
                {threat.iocs.map((ioc, i) => (
                  <div key={ioc} className="ioc-item">
                    <span>{ioc}</span>
                    <button
                      className={`ioc-copy ${copiedIdx === i ? "copied" : ""}`}
                      onClick={() => copyIOC(ioc, i)}
                    >
                      {copiedIdx === i ? "✓" : "Copy"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-header">
              <div className="eyebrow">Attribution</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.85rem" }}>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Actor: </span>
                <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{threat.actor}</span>
              </div>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Malware: </span>
                <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{threat.malware_family}</span>
              </div>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Sentiment: </span>
                <span style={{ color: threat.sentiment === "negative" ? "var(--critical)" : "var(--text-primary)", fontWeight: 600, textTransform: "capitalize" }}>
                  {threat.sentiment}
                </span>
              </div>
            </div>
          </div>

          {threat.integrations.length > 0 && (
            <div className="card">
              <div className="card-header">
                <div className="eyebrow">Tool Integrations</div>
              </div>
              <div className="threat-tags">
                {threat.integrations.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
