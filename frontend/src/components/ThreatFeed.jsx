import { useState } from "react";
import SeverityBadge from "./ui/SeverityBadge";
import RiskGauge from "./ui/RiskGauge";
import LoadingSpinner from "./ui/LoadingSpinner";

export default function ThreatFeed({
  threats,
  loading,
  search,
  onSearchChange,
  filter,
  onFilterChange,
  statusFilter,
  onStatusFilterChange,
  sourceFilter,
  onSourceFilterChange,
  onApply,
  onStatusUpdate,
  onSelect,
}) {
  if (loading) return <LoadingSpinner />;
  const sourceCount = new Set(threats.map((threat) => threat.source_type)).size;
  const highPriorityCount = threats.filter((threat) => ["high", "critical"].includes(threat.severity)).length;

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Threat Intelligence Feed</h1>
            <p>Aggregated threats from news, social media, security reports, and collaboration feeds</p>
          </div>
          <div className="header-chip">Feed Sync Active</div>
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Visible Threats: {threats.length}</div>
          <div className="header-meta-item">High Priority: {highPriorityCount}</div>
          <div className="header-meta-item">Active Source Types: {sourceCount}</div>
        </div>
      </div>

      <div className="feed-toolbar">
        <div className="search-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="feed-search"
            type="search"
            placeholder="Search threats, IOCs, actors, keywords…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onApply()}
          />
        </div>
        <select className="feed-select" value={filter} onChange={(e) => onFilterChange(e.target.value)}>
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select className="feed-select" value={statusFilter} onChange={(e) => onStatusFilterChange(e.target.value)}>
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="investigating">Investigating</option>
          <option value="monitoring">Monitoring</option>
          <option value="mitigated">Mitigated</option>
        </select>
        <select className="feed-select" value={sourceFilter} onChange={(e) => onSourceFilterChange(e.target.value)}>
          <option value="all">All Sources</option>
          <option value="news">News</option>
          <option value="social_media">Social Media</option>
          <option value="security_report">Security Report</option>
          <option value="threat_feed">Threat Feed</option>
          <option value="collaboration">Collaboration</option>
        </select>
        <button className="feed-btn primary" onClick={onApply}>Apply Filters</button>
      </div>

      {threats.length === 0 ? (
        <div className="empty-state">No threats match the current filters.</div>
      ) : (
        <div className="threat-list">
          {threats.map((threat) => (
            <div
              key={threat.id}
              className={`threat-row ${threat.severity}`}
              onClick={() => onSelect(threat.id)}
            >
              <div>
                <div className="threat-title">
                  {threat.title}
                  <SeverityBadge severity={threat.severity} />
                </div>
                <div className="threat-summary">{threat.summary}</div>
                <div className="threat-meta">
                  <span>{threat.source_name}</span>
                  <span>{threat.source_type.replaceAll("_", " ")}</span>
                  <span>{new Date(threat.published_at).toLocaleString()}</span>
                  <span>{threat.region}</span>
                </div>
                <div className="threat-tags">
                  {threat.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                  {threat.tactics.slice(0, 2).map((t) => (
                    <span key={t} className="tag tactic">{t}</span>
                  ))}
                </div>
              </div>
              <div className="threat-side" onClick={(e) => e.stopPropagation()}>
                <RiskGauge score={threat.risk_score} severity={threat.severity} size={64} strokeWidth={5} />
                <select
                  className="status-select"
                  value={threat.status}
                  onChange={(e) => onStatusUpdate(threat.id, e.target.value)}
                >
                  <option value="new">New</option>
                  <option value="investigating">Investigating</option>
                  <option value="monitoring">Monitoring</option>
                  <option value="mitigated">Mitigated</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
