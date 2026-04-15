export default function ActivityPulse({ type = "live", label }) {
  return (
    <span className="activity-pulse">
      <span className={`pulse-dot ${type}`} />
      <span className="pulse-text">{label}</span>
    </span>
  );
}
