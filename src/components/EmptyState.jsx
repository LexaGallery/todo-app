import './EmptyState.css';

export default function EmptyState() {
  return (
    <div className="empty-state" role="status">
      <span className="empty-state__icon" aria-hidden="true">
        📝
      </span>
      <h2 className="empty-state__heading">No tasks yet</h2>
      <p className="empty-state__subtext">
        You&apos;re all caught up — add something new below whenever you&apos;re ready.
      </p>
    </div>
  );
}
