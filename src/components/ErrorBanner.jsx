import './ErrorBanner.css';

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="error-banner" role="alert">
      <p className="error-banner__message">{message}</p>
      <button type="button" className="error-banner__retry" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}
