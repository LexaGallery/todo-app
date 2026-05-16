import EmptyState from './EmptyState.jsx';
import ErrorBanner from './ErrorBanner.jsx';
import LoadingState from './LoadingState.jsx';
import TodoList from './TodoList.jsx';
import '../styles/TodoListArea.css';

export default function TodoListArea({
  listState,
  todos,
  saveError,
  onRetry,
  onToggle,
  onDelete,
}) {
  return (
    <section className="todo-list-area" aria-live="polite">
      {listState === 'loading' && <LoadingState />}
      {listState === 'empty' && <EmptyState />}
      {listState === 'error' && (
        <ErrorBanner
          message={
            saveError
              ? 'We could not save your task. Please try again.'
              : 'We could not load your tasks. Please try again.'
          }
          onRetry={onRetry}
        />
      )}
      {listState === 'populated' && (
        <TodoList todos={todos} onToggle={onToggle} onDelete={onDelete} />
      )}
    </section>
  );
}
