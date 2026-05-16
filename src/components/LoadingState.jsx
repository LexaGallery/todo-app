import '../styles/LoadingState.css';

const SKELETON_COUNT = 4;

export default function LoadingState() {
  return (
    <div className="loading-state" role="status" aria-label="Loading tasks">
      <ul className="loading-state__list" aria-hidden="true">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={index} className="loading-state__row">
            <span className="loading-state__checkbox" />
            <span className="loading-state__text" />
            <span className="loading-state__meta" />
          </li>
        ))}
      </ul>
    </div>
  );
}
