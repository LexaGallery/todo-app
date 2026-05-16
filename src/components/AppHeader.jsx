import '../styles/AppHeader.css';

export default function AppHeader({ showError, onToggleError }) {
  return (
    <header className="app-header">
      <h1 className="app-header__title">Todo</h1>
      <button
        type="button"
        className="app-header__simulate"
        onClick={onToggleError}
        aria-pressed={showError}
      >
        {showError ? 'Hide error' : 'Simulate error'}
      </button>
    </header>
  );
}
