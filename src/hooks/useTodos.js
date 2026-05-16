import { useCallback, useEffect, useState } from 'react';
import {
  createTodo as apiCreateTodo,
  deleteTodo as apiDeleteTodo,
  fetchTodos,
  toggleTodo as apiToggleTodo,
} from '../mock/mockApi.js';

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [listState, setListState] = useState('loading');
  const [isRetrying, setIsRetrying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const loadTodos = useCallback(async () => {
    setListState('loading');
    setSaveError(false);
    try {
      const data = await fetchTodos();
      setTodos(data);
      setListState(data.length === 0 ? 'empty' : 'populated');
    } catch {
      setListState('error');
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const handleRetry = useCallback(async () => {
    setIsRetrying(true);
    await loadTodos();
    setIsRetrying(false);
  }, [loadTodos]);

  const handleCreate = useCallback(
    async (description) => {
      setIsSubmitting(true);
      setSaveError(false);
      try {
        const todo = await apiCreateTodo(description);
        setTodos((prev) => [todo, ...prev]);
        setListState('populated');
        setIsSubmitting(false);
        return { ok: true };
      } catch {
        setSaveError(true);
        setListState('error');
        setIsSubmitting(false);
        return { ok: false };
      }
    },
    [],
  );

  const handleToggle = useCallback(async (id) => {
    await apiToggleTodo(id);
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }, []);

  const handleDelete = useCallback(async (id) => {
    await apiDeleteTodo(id);
    setTodos((prev) => {
      const next = prev.filter((todo) => todo.id !== id);
      if (next.length === 0) {
        setListState('empty');
      }
      return next;
    });
  }, []);

  return {
    todos,
    listState,
    isRetrying,
    isSubmitting,
    saveError,
    handleRetry,
    handleCreate,
    handleToggle,
    handleDelete,
  };
}
