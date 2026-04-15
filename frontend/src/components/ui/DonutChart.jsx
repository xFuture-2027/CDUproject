import { useEffect, useState } from "react";

const SEVERITY_COLORS = {
  critical: "#ef4444",
  high: "#f97316",
  medium: "#eab308",
  low: "#10b981",
};

const ORDER = ["critical", "high", "medium", "low"];

export default function DonutChart({ data, size = 160, strokeWidth = 18 }) {
  const [progress, setProgress] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = Object.values(data).reduce((s, v) => s + v, 0);

  useEffect(() => {
    const duration = 1000;
    const start = performance.now();
    let raf;
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  let offset = 0;
  const segments = ORDER.filter((k) => data[k]).map((key) => {
    const value = data[key];
    const pct = total > 0 ? value / total : 0;
    const length = circumference * pct * progress;
    const gap = circumference - length;
    const rotation = (offset / total) * 360;
    offset += value;
    return { key, value, color: SEVERITY_COLORS[key], length, gap, rotation };
  });

  return (
    <div className="donut-container">
      <div className="donut-chart" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(148,163,184,0.06)"
            strokeWidth={strokeWidth}
          />
          {segments.map((seg) => (
            <circle
              key={seg.key}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${seg.length} ${seg.gap}`}
              strokeLinecap="butt"
              transform={`rotate(${-90 + seg.rotation} ${size / 2} ${size / 2})`}
              style={{ filter: `drop-shadow(0 0 3px ${seg.color}33)` }}
            />
          ))}
        </svg>
        <div className="donut-center">
          <span className="donut-total">{total}</span>
          <span className="donut-label">Total</span>
        </div>
      </div>
      <div className="donut-legend">
        {ORDER.filter((k) => data[k]).map((key) => (
          <div key={key} className="legend-item">
            <span className={`legend-dot ${key}`} />
            <span className="legend-name">{key}</span>
            <span className="legend-count">{data[key]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
