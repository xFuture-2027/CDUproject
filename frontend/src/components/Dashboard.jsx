import { useState, useEffect } from "react";
import StatCard from "./ui/StatCard";
import DonutChart from "./ui/DonutChart";
import BarChart from "./ui/BarChart";
import SeverityBadge from "./ui/SeverityBadge";
import ActivityPulse from "./ui/ActivityPulse";
import LoadingSpinner from "./ui/LoadingSpinner";

const TACTIC_COLORS = [
  "cyan", "purple", "blue", "cyan", "purple", "blue", "cyan", "purple", "blue",
];

function useRelativeTime() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Dashboard({ overview, alerts, onNavigate }) {
  const now = useRelativeTime();
  if (!overview) return <LoadingSpinner />;

  const sourceData = Object.entries(overview.source_breakdown).map(([label, value]) => ({
    label,
    value,
    tone: "cyan",
  }));

  const tacticData = Object.entries(overview.tactic_breakdown)
    .sort((a, b) => b[1] - a[1])
    .map(([label, value], i) => ({
      label,
      value,
      tone: TACTIC_COLORS[i % TACTIC_COLORS.length],
    }));

  const industryData = Object.entries(overview.industry_breakdown)
    .sort((a, b) => b[1] - a[1])
    .map(([label, value]) => ({
      label,
      value,
      tone: "blue",
    }));
  const priorityThreat = overview.recent_alerts?.[0];
  const sourceCount = sourceData.length;
  const tacticCount = tacticData.length;
  const sectorCount = industryData.length;

  return (
    <div className="page-enter">
      <div className="page-header command-header">
        <div className="header-row">
          <div>
            <h1>Threat Command Console</h1>
            <p>Real-time cyber threat intelligence overview across collection, alerting, hunting, reporting, and compliance.</p>
          </div>
          <ActivityPulse type="live" label="Live Monitoring" />
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Sources Online: {sourceCount}</div>
          <div className="header-meta-item">ATT&CK Tactics: {tacticCount}</div>
          <div className="header-meta-item">Sectors Impacted: {sectorCount}</div>
          <div className="header-meta-item">Priority Alerts: {overview.active_alerts}</div>
          <span className="last-updated">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            Last sync: {new Date(now).toLocaleTimeString()}
          </span>
        </div>
      </div>

      <div className="dashboard-hero card scan-line">
        <div className="dashboard-hero-main">
          <div className="hero-kicker">Cyber Operations Command</div>
          <h2>Adversary pressure is rising across {sectorCount} monitored sectors.</h2>
          <p>
            Monitor live feeds, correlate ATT&amp;CK behaviors, prioritize alerts, and move directly into
            hunting or response workflows from one operational console.
          </p>
          <div className="hero-pill-row">
            <span className="hero-pill">Threat Feed Aggregation</span>
            <span className="hero-pill">IOC Extraction</span>
            <span className="hero-pill">Alerting And Triage</span>
            <span className="hero-pill">Threat Hunting</span>
            <span className="hero-pill">Compliance Mapping</span>
          </div>
        </div>

        <div className="dashboard-hero-side">
          <div className="hero-side-label">Priority Signal</div>
          {priorityThreat ? (
            <>
              <SeverityBadge severity={priorityThreat.severity} />
              <h3>{priorityThreat.title}</h3>
              <p className="priority-summary">{priorityThreat.summary}</p>
              <div className="priority-footnote">
                <span>{priorityThreat.source_name}</span>
                <span>{priorityThreat.region}</span>
                <span>Risk {Math.round(priorityThreat.risk_score)}</span>
              </div>
            </>
          ) : (
            <p className="priority-summary">No priority signal available.</p>
          )}
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Threats Indexed"
          value={overview.total_threats}
          detail="Unified intelligence objects"
          tone="cyan"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          }
        />
        <StatCard
          label="Active Alerts"
          value={overview.active_alerts}
          detail="Events needing attention"
          tone="red"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          }
        />
        <StatCard
          label="Average Risk"
          value={`${overview.average_risk_score}%`}
          detail="Severity-weighted score"
          tone="orange"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          }
        />
        <StatCard
          label="High Severity"
          value={overview.high_severity_count}
          detail="Urgent containment needed"
          tone="purple"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          }
        />
      </div>

      <div className="dashboard-row two-col">
        <div className="card scan-line-hover">
          <div className="card-header">
            <div className="eyebrow">Severity Distribution</div>
            <h3>Threat Severity Breakdown</h3>
          </div>
          <DonutChart data={overview.severity_breakdown} />
        </div>

        <div className="card scan-line-hover">
          <div className="card-header">
            <div className="eyebrow">Intelligence Sources</div>
            <h3>Source Coverage</h3>
          </div>
          <BarChart data={sourceData} />
        </div>
      </div>

      <div className="dashboard-row two-col">
        <div className="card scan-line-hover">
          <div className="card-header">
            <div className="eyebrow">MITRE ATT&CK Mapping</div>
            <h3>Observed Tactics</h3>
          </div>
          <BarChart data={tacticData} />
        </div>

        <div className="card scan-line-hover">
          <div className="card-header">
            <div className="eyebrow">Impact Analysis</div>
            <h3>Affected Industries</h3>
          </div>
          <BarChart data={industryData} />
        </div>
      </div>

      <div className="dashboard-row">
        <div className="card">
          <div className="card-header">
            <div className="eyebrow">Recent Alerts</div>
            <h3>High-Priority Intelligence</h3>
          </div>
          <div className="alert-grid">
            {(overview.recent_alerts || []).slice(0, 4).map((alert) => (
              <div
                key={alert.id}
                className={`alert-card ${alert.severity} scan-line-hover`}
                onClick={() => onNavigate("detail", alert.id)}
              >
                <SeverityBadge severity={alert.severity} />
                <h4>{alert.title}</h4>
                <p>{alert.recommended_action}</p>
                <div className="alert-meta">
                  <span>{alert.source_name}</span>
                  <span>{new Date(alert.published_at).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
