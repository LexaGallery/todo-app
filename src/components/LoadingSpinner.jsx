import './LoadingSpinner.css';

export default function LoadingSpinner() {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="loading-spinner__dots" aria-hidden="true">
        <span className="loading-spinner__dot" />
        <span className="loading-spinner__dot" />
        <span className="loading-spinner__dot" />
      </div>
      <p className="loading-spinner__label">LOADING...</p>
    </div>
  );
}
