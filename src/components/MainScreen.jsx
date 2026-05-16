import AppHeader from './AppHeader.jsx';
import TodoInput from './TodoInput.jsx';
import TodoListArea from './TodoListArea.jsx';
import '../styles/MainScreen.css';

export default function MainScreen({
  todos,
  listState,
  saveError,
  onRetry,
  onCreate,
  onToggle,
  onDelete,
}) {
  return (
    <div className="main-screen">
      <AppHeader />
      <main className="main-screen__content">
        <TodoListArea
          listState={listState}
          todos={todos}
          saveError={saveError}
          onRetry={onRetry}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      </main>
      <footer className="main-screen__footer">
        <TodoInput onAdd={onCreate} />
      </footer>
    </div>
  );
}
