export default function LoadingSpinner({ text = "Loading intelligence data…" }) {
  return (
    <div className="loading-spinner">
      <div className="spinner-ring" />
      <span className="spinner-text">{text}</span>
    </div>
  );
}
