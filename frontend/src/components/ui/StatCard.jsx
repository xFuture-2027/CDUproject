import { useEffect, useState } from "react";

export default function StatCard({ label, value, detail, icon, tone = "cyan" }) {
  const [displayed, setDisplayed] = useState(0);
  const target = typeof value === "number" ? value : parseFloat(value) || 0;
  const isPercent = typeof value === "string" && value.includes("%");

  useEffect(() => {
    if (target === 0) { setDisplayed(0); return; }
    let start = 0;
    const duration = 900;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      start = ease * target;
      setDisplayed(start);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [target]);

  const formatted = isPercent
    ? `${displayed.toFixed(1)}%`
    : Number.isInteger(target)
    ? Math.round(displayed)
    : displayed.toFixed(1);

  return (
    <div className={`stat-card ${tone}`}>
      {icon && <div className={`stat-icon ${tone}`}>{icon}</div>}
      <div className="stat-label">{label}</div>
      <div className="stat-value">{formatted}</div>
      <div className="stat-detail">{detail}</div>
    </div>
  );
}
