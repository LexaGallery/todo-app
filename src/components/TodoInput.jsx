import { useState } from 'react';
import './TodoInput.css';

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const trimmed = value.trim();
  const canSubmit = trimmed.length > 0 && !isSubmitting;

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    try {
      const result = await onAdd(trimmed);
      const failed = result === false || result?.ok === false;
      if (!failed) {
        setValue('');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="todo-input" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        className="todo-input__field"
        placeholder="Add a task…"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        disabled={isSubmitting}
        maxLength={200}
        aria-label="New task description"
      />
      <button
        type="submit"
        className="todo-input__submit"
        disabled={!canSubmit}
      >
        {isSubmitting ? 'Adding…' : 'Add'}
      </button>
    </form>
  );
}
