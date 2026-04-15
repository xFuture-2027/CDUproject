export default function BarChart({ data, maxValue, tone = "cyan" }) {
  const max = maxValue || Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="bar-chart">
      {data.map((item) => (
        <div key={item.label} className="bar-row">
          <div className="bar-label-row">
            <span className="label">{item.label.replaceAll("_", " ")}</span>
            <span className="value">{item.value}</span>
          </div>
          <div className="bar-track">
            <div
              className={`bar-fill ${item.tone || tone}`}
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
