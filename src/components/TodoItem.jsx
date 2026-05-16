import './TodoItem.css';

function formatCreatedAt(isoString) {
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TodoItem({
  id,
  text,
  completed,
  createdAt,
  onToggle,
  onDelete,
}) {
  return (
    <li className={`todo-item${completed ? ' todo-item--completed' : ''}`}>
      <label className="todo-item__checkbox">
        <input
          type="checkbox"
          className="todo-item__checkbox-input"
          checked={completed}
          onChange={() => onToggle(id)}
          aria-label={`Mark "${text}" as ${completed ? 'incomplete' : 'complete'}`}
        />
        <span className="todo-item__checkbox-box" aria-hidden="true" />
      </label>

      <div className="todo-item__content">
        <span className="todo-item__text">{text}</span>
        <time className="todo-item__date" dateTime={createdAt}>
          {formatCreatedAt(createdAt)}
        </time>
      </div>

      <button
        type="button"
        className="todo-item__delete"
        onClick={() => onDelete(id)}
        aria-label={`Delete "${text}"`}
      >
        <span aria-hidden="true">×</span>
      </button>
    </li>
  );
}
