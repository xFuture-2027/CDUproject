import { useEffect, useState, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import ThreatFeed from "./components/ThreatFeed";
import ThreatDetail from "./components/ThreatDetail";
import Alerts from "./components/Alerts";
import ThreatHunting from "./components/ThreatHunting";
import Reports from "./components/Reports";
import Compliance from "./components/Compliance";
import Integrations from "./components/Integrations";
import VivaGuide from "./components/VivaGuide";
import LoadingSpinner from "./components/ui/LoadingSpinner";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

function SystemStatusPanel({ title, message, onRetry }) {
  return (
    <div className="page-enter">
      <div className="card system-status-card">
        <div className="card-header">
          <div className="eyebrow">System Status</div>
          <h3>{title}</h3>
        </div>
        <p className="system-status-copy">{message}</p>
        <div className="system-status-actions">
          <button className="feed-btn primary" onClick={onRetry}>Retry Connection</button>
          <a className="feed-btn secondary system-link-btn" href="/api/health" target="_blank" rel="noreferrer">
            Check API Health
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedThreatId, setSelectedThreatId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Data state
  const [overview, setOverview] = useState(null);
  const [threats, setThreats] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [hunts, setHunts] = useState([]);
  const [report, setReport] = useState(null);
  const [compliance, setCompliance] = useState(null);
  const [integrations, setIntegrations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams();
      if (search) query.set("search", search);
      if (severityFilter !== "all") query.set("severity", severityFilter);
      if (statusFilter !== "all") query.set("status", statusFilter);
      if (sourceFilter !== "all") query.set("source_type", sourceFilter);

      const [ovRes, thRes, alRes, huRes, rpRes, coRes, inRes] = await Promise.all([
        fetch(`${API_BASE}/api/overview`),
        fetch(`${API_BASE}/api/threats?${query.toString()}`),
        fetch(`${API_BASE}/api/alerts`),
        fetch(`${API_BASE}/api/hunts`),
        fetch(`${API_BASE}/api/reports`),
        fetch(`${API_BASE}/api/compliance`),
        fetch(`${API_BASE}/api/integrations`),
      ]);

      const responses = [ovRes, thRes, alRes, huRes, rpRes, coRes, inRes];
      if (responses.some((response) => !response.ok)) {
        throw new Error("The CTI backend is reachable, but one or more API endpoints returned an error.");
      }

      const [ovJson, thJson, alJson, huJson, rpJson, coJson, inJson] = await Promise.all([
        ovRes.json(),
        thRes.json(),
        alRes.json(),
        huRes.json(),
        rpRes.json(), coRes.json(), inRes.json(),
      ]);

      setOverview(ovJson);
      setThreats(thJson.items);
      setAlerts(alJson.items);
      setHunts(huJson);
      setReport(rpJson);
      setCompliance(coJson);
      setIntegrations(inJson);
    } catch (err) {
      console.error("Failed to load data:", err);
      setError(
        "The CTI backend is not responding. Start the FastAPI server with: cd backend && source .venv/bin/activate && uvicorn app.main:app --host 127.0.0.1 --port 8000",
      );
    } finally {
      setLoading(false);
    }
  }, [search, severityFilter, statusFilter, sourceFilter]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function handleStatusUpdate(id, status) {
    try {
      await fetch(`${API_BASE}/api/threats/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      loadAll();
    } catch (err) {
      console.error("Status update failed:", err);
    }
  }

  function navigate(target, threatId) {
    if (target === "detail" && threatId) {
      setSelectedThreatId(threatId);
      setPage("detail");
    } else {
      setSelectedThreatId(null);
      setPage(target);
    }
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleThreatSelect(id) {
    navigate("detail", id);
  }

  const selectedThreat = threats.find((t) => t.id === selectedThreatId)
    || alerts.find((a) => a.id === selectedThreatId)
    || overview?.recent_alerts?.find((a) => a.id === selectedThreatId);

  function renderPage() {
    if (loading && !overview && !error) {
      return <LoadingSpinner />;
    }

    if (error && !overview) {
      return (
        <SystemStatusPanel
          title="Backend Connection Required"
          message={error}
          onRetry={loadAll}
        />
      );
    }

    switch (page) {
      case "dashboard":
        return (
          <Dashboard
            overview={overview}
            alerts={alerts}
            onNavigate={navigate}
          />
        );
      case "threats":
        return (
          <ThreatFeed
            threats={threats}
            loading={loading}
            search={search}
            onSearchChange={setSearch}
            filter={severityFilter}
            onFilterChange={setSeverityFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            sourceFilter={sourceFilter}
            onSourceFilterChange={setSourceFilter}
            onApply={loadAll}
            onStatusUpdate={handleStatusUpdate}
            onSelect={handleThreatSelect}
          />
        );
      case "detail":
        return (
          <ThreatDetail
            threat={selectedThreat}
            onBack={() => navigate("threats")}
            onStatusUpdate={handleStatusUpdate}
          />
        );
      case "alerts":
        return (
          <Alerts
            alerts={alerts}
            loading={loading}
            onSelect={handleThreatSelect}
          />
        );
      case "hunting":
        return <ThreatHunting hunts={hunts} loading={loading} />;
      case "reports":
        return <Reports report={report} loading={loading} />;
      case "compliance":
        return <Compliance compliance={compliance} loading={loading} />;
      case "integrations":
        return <Integrations integrations={integrations} loading={loading} />;
      case "viva":
        return <VivaGuide loading={loading} />;
      default:
        return <Dashboard overview={overview} alerts={alerts} onNavigate={navigate} />;
    }
  }

  const activePage = page === "detail" ? "threats" : page;

  return (
    <div className="app-shell">
      <div className="app-backdrop" aria-hidden="true">
        <div className="backdrop-grid" />
        <div className="backdrop-blip blip-a" />
        <div className="backdrop-blip blip-b" />
        <div className="backdrop-blip blip-c" />
      </div>

      <div className="app-layout">
      <button
        className="mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {mobileOpen && (
        <div className="mobile-overlay visible" onClick={() => setMobileOpen(false)} />
      )}

      <Sidebar
        active={activePage}
        onNavigate={navigate}
        badges={{ alerts: alerts.length }}
        overview={overview}
        hunts={hunts}
      />

      <main className="main-content">
        {renderPage()}
      </main>
      </div>
    </div>
  );
}
