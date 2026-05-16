import { useEffect, useState } from 'react';
import AppHeader from './components/AppHeader.jsx';
import EmptyState from './components/EmptyState.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import TodoInput from './components/TodoInput.jsx';
import TodoList from './components/TodoList.jsx';
import './styles/MainScreen.css';
import './styles/TodoListArea.css';
const LOADING_DURATION_MS = 1500;
const FETCH_ERROR_MESSAGE = 'We could not load your tasks. Please try again.';

const MOCK_TODOS = [
  {
    id: '1',
    text: 'Review project brief',
    completed: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    text: 'Sketch component hierarchy',
    completed: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    text: 'Polish interaction states',
    completed: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTodos(MOCK_TODOS);
    }, LOADING_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  function handleToggleError() {
    setShowError((prev) => !prev);
  }

  function handleRetry() {
    setShowError(false);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setTodos(MOCK_TODOS);
    }, LOADING_DURATION_MS);
  }

  async function handleAdd(text) {
    setTodos((prev) => [
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    return { ok: true };
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  return (
    <div className="main-screen">
      <AppHeader
        showError={showError}
        onToggleError={handleToggleError}
      />

      <main className="main-screen__content">
        <section className="todo-list-area" aria-live="polite">
          {showError && (
            <ErrorBanner
              message={FETCH_ERROR_MESSAGE}
              onRetry={handleRetry}
            />
          )}

          {isLoading ? (
            <LoadingSpinner />
          ) : todos.length === 0 ? (
            <EmptyState />
          ) : (
            <TodoList
              todos={todos}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>

      <footer className="main-screen__footer">
        <TodoInput onAdd={handleAdd} />
      </footer>
    </div>
  );
}
