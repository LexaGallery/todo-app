const MOCK_DELAY_MS = 1000;

const initialTodos = [
  {
    id: '1',
    text: 'Review project brief',
    completed: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    text: 'Sketch component hierarchy',
    completed: true,
    createdAt: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    text: 'Polish interaction states',
    completed: false,
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
];

let todos = [...initialTodos];
let shouldFailFetch = false;
let shouldFailSave = false;

function delay(ms = MOCK_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function setMockFetchFailure(value) {
  shouldFailFetch = value;
}

export function setMockSaveFailure(value) {
  shouldFailSave = value;
}

export async function fetchTodos() {
  await delay();
  if (shouldFailFetch) {
    throw new Error('Could not load your tasks.');
  }
  return [...todos].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
}

export async function createTodo(description) {
  await delay(400);
  if (shouldFailSave) {
    throw new Error('Could not save your task.');
  }
  const todo = {
    id: crypto.randomUUID(),
    text: description.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  todos = [todo, ...todos];
  return todo;
}

export async function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
  return todos.find((todo) => todo.id === id);
}

export async function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
}

export function resetMockData() {
  todos = [...initialTodos];
  shouldFailFetch = false;
  shouldFailSave = false;
}
