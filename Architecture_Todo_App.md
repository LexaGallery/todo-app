# Architecture Document
## Todo App — Designer Track

---

## Overview

This document describes the frontend architecture for the Todo App prototype. It covers component structure, data flow, state management, technical design decisions, and the rationale behind key choices. The architecture is intentionally scoped to match the v1 PRD: four core actions, mock data, no backend.

---

## System Context

```
┌─────────────────────────────────────────┐
│              Browser / Client            │
│                                         │
│   ┌─────────────────────────────────┐   │
│   │         Todo App (SPA)          │   │
│   │                                 │   │
│   │  ┌──────────┐  ┌─────────────┐  │   │
│   │  │  UI Layer │  │ State Layer │  │   │
│   │  └──────────┘  └─────────────┘  │   │
│   │         │             │         │   │
│   │         └──────┬──────┘         │   │
│   │                │               │   │
│   │       ┌────────▼────────┐       │   │
│   │       │   Mock Service  │       │   │
│   │       │  (simulates API)│       │   │
│   │       └─────────────────┘       │   │
│   └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

No real backend exists in v1. A mock service layer simulates async data fetching and mutations, enabling realistic loading and error states without a live API.

---

## Technology Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| **Framework** | React (functional components + hooks) | Industry standard, composable, well-suited to component-driven design |
| **Language** | TypeScript | Type safety improves spec fidelity; interfaces double as living documentation |
| **Styling** | CSS Modules or Tailwind CSS | Scoped styles prevent leakage; utility classes accelerate responsive layout |
| **State** | React `useState` / `useReducer` | Sufficient for v1 scope; no external state library needed |
| **Build tool** | Vite | Fast dev server and HMR; minimal config overhead |
| **Testing** | Vitest + React Testing Library | Unit and integration tests aligned with user-facing behaviour |

---

## Component Architecture

### Hierarchy

```
<App>
  └── <TodoShell>              # Layout wrapper, handles global UI state
        ├── <Header>           # App title / branding
        ├── <AddTodoForm>      # Controlled input + submit for creating todos
        ├── <TodoList>         # Renders list or appropriate empty/error state
        │     ├── <LoadingState>
        │     ├── <ErrorState>
        │     ├── <EmptyState>
        │     └── <TodoItem>[] # One per todo
        │           ├── <Checkbox>     # Toggle completion
        │           ├── <TodoText>     # Description + timestamp
        │           └── <DeleteButton> # Remove action
        └── <Footer>           # Optional metadata / count
```

### Component Responsibilities

**`<App>`**
Entry point. Initialises state and wires the mock service layer. Passes state and handlers down via props.

**`<TodoShell>`**
Provides layout and responsive structure. Acts as the visual container — desktop and mobile layouts are handled here via CSS.

**`<AddTodoForm>`**
Controlled form component. Manages its own input value locally. Calls an `onAdd(description: string)` prop on submission. Includes validation (non-empty input) and disabled state during loading.

**`<TodoList>`**
Pure presentational component. Receives `status`, `todos`, `onComplete`, and `onDelete` props. Renders the appropriate child based on `status`:
- `'loading'` → `<LoadingState>`
- `'error'` → `<ErrorState>`
- `todos.length === 0` → `<EmptyState>`
- otherwise → maps `todos` to `<TodoItem>`

**`<TodoItem>`**
Renders a single todo. Receives the item data and two callbacks: `onToggle(id)` and `onDelete(id)`. Visually differentiates completed items via CSS class.

**`<LoadingState>`, `<EmptyState>`, `<ErrorState>`**
Standalone presentational components for each non-populated state. Designed to be polished and on-brand, not placeholder UI.

---

## Data Flow

The application follows a unidirectional data flow pattern.

```
User Action
    │
    ▼
Event Handler (in App)
    │
    ▼
Mock Service (async, may throw)
    │
    ├── success → update state → re-render
    └── failure → set error state → re-render
```

All state lives in `<App>` and is passed down as props. No prop drilling beyond two levels; the component tree is shallow enough that this is appropriate for v1 without a context provider.

---

## State Model

### Application State Shape

```typescript
type AppStatus = 'loading' | 'idle' | 'error';

interface Todo {
  id: string;           // UUID
  description: string;  // User-entered text
  completed: boolean;   // Toggle state
  createdAt: Date;      // Timestamp set on creation
}

interface AppState {
  todos: Todo[];
  status: AppStatus;
  errorMessage: string | null;
}
```

### State Transitions

```
         ┌─────────────┐
   init  │             │
────────▶│   loading   │
         │             │
         └──────┬──────┘
                │
        ┌───────┴────────┐
        │                │
        ▼                ▼
    ┌───────┐        ┌───────┐
    │ idle  │        │ error │
    └───────┘        └───────┘
        ▲                │
        │   retry        │
        └────────────────┘
```

Mutations (add, toggle, delete) are optimistic: state is updated immediately, then the mock service is called. On simulated failure, state is rolled back and `status` is set to `'error'`.

---

## Mock Service Layer

The mock service simulates async API behaviour. It is the only place where artificial latency and error simulation are introduced.

```typescript
// Interface the real service would also implement
interface TodoService {
  fetchTodos(): Promise<Todo[]>;
  addTodo(description: string): Promise<Todo>;
  toggleTodo(id: string): Promise<Todo>;
  deleteTodo(id: string): Promise<void>;
}
```

### Behaviour

- **Latency:** Each method introduces a configurable delay (default: 600ms) to simulate network round-trips
- **Error simulation:** A configurable error rate (default: 0%) allows the error state to be triggered deterministically in development/testing
- **Persistence:** Mock data is held in module-level memory for the session; no localStorage or IndexedDB in v1

---

## Responsive Layout

The layout adapts across two breakpoints:

| Breakpoint | Layout |
|------------|--------|
| `< 640px` (mobile) | Single column, full-width input and list items, touch-friendly tap targets (min 44px) |
| `≥ 640px` (desktop) | Centred single-column content with max-width constraint (~600px); comfortable padding |

No complex grid is required given the linear nature of a todo list. Responsive behaviour is handled purely in CSS.

---

## Interaction States

All interactive components must implement the full set of states:

| State | CSS Mechanism | Notes |
|-------|--------------|-------|
| Default | Base styles | — |
| Hover | `:hover` | Subtle background or colour shift |
| Active | `:active` | Pressed/depressed visual feedback |
| Focus | `:focus-visible` | Keyboard navigation ring; must meet WCAG AA contrast |
| Disabled | `[disabled]` + `:disabled` | Reduced opacity; pointer-events: none |
| Completed | `.is-completed` class | Strikethrough text, muted colour |

---

## Key Architectural Decisions

### ADR 1: No external state management library
**Decision:** Use React's built-in `useState` / `useReducer`.
**Rationale:** The v1 state is a flat list of todos plus a status flag. Redux, Zustand, or similar tools would add ceremony without meaningful benefit at this scope. If filtering, sorting, or user sessions are added in v2, this can be revisited.

### ADR 2: Mock service behind an interface
**Decision:** Abstract data access behind a `TodoService` interface rather than calling mock functions directly from components.
**Rationale:** This means the real API implementation in a future version requires no changes to component code — only a swap of the service implementation. It also makes the service trivially mockable in tests.

### ADR 3: Optimistic UI updates
**Decision:** Apply state changes immediately, then confirm via the mock service; roll back on failure.
**Rationale:** The PRD requires UI updates to feel instant. Waiting for a simulated async response before updating the UI would create an artificial lag that contradicts this requirement.

### ADR 4: All UI states treated as first-class
**Decision:** Loading, empty, and error states are implemented as dedicated components, not inline conditionals with placeholder text.
**Rationale:** The PRD explicitly requires these states to feel polished. Treating them as first-class components ensures they receive the same design attention as the happy path.

### ADR 5: TypeScript throughout
**Decision:** All source files use TypeScript.
**Rationale:** The `Todo` interface and `AppState` type serve as living documentation that keeps the implementation aligned with the data model defined in this document. Type errors surface spec mismatches at compile time.

---

## Future Considerations

The following are explicitly out of scope for v1 but the architecture accommodates them:

- **Authentication:** The mock service layer maps cleanly to an authenticated REST or GraphQL client. No component changes needed.
- **Filtering / Sorting:** The `todos` array can be derived via a selector function before being passed to `<TodoList>`, without changing the state shape.
- **Persistence:** Swapping the in-memory mock for a `localStorage` adapter or real API requires only a new `TodoService` implementation.
- **Prioritisation / Deadlines:** Additive fields on the `Todo` interface; `<TodoItem>` can be extended without structural changes.
