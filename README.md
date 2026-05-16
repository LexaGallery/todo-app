# Todo App — BMAD + Cursor Prototype

A working frontend prototype of a Todo application, built using Spec-Driven Development with the BMAD framework and Cursor. The prototype uses mock data in place of a live backend and covers all core flows and UI states.

---

## How to run locally

1. Open Terminal
2. Run `cd ~/Desktop/todo-app`
3. Run `npm install`
4. Run `npm run dev`
5. Open the URL shown in the terminal (usually `http://localhost:5173`)

---

## BMAD artifacts

- `project-brief.md` — confirms the scope of the UI, what is explicitly out of scope, and the success criteria for the prototype
- `component-inventory.md` — lists every screen, component, and user flow required for the application
- `user-stories.md` — one story per core flow and UI state, each with UI-focused acceptance criteria

---

## Style guide

`style-guide.md` defines all design tokens, type sizes, spacing rules, and component states. The aesthetic is mono brutalist with a warm parchment background. All colour combinations were WCAG AA checked before implementation.

---

## Components

Six components were built:

- `TodoInput` — text input and submit button for adding new tasks
- `TodoList` — renders the full list of todo items from the mock data array
- `TodoItem` — individual task row with checkbox, timestamp, and delete button
- `EmptyState` — shown when no todos exist
- `LoadingSpinner` — animated dots shown for 1.5 seconds on initial load
- `ErrorBanner` — displayed when a data fetch failure is simulated, with a Retry button

---

## How I used BMAD and Cursor together

BMAD was used in Claude.ai to generate all three specification documents before any code was written. Those specs were then used as the direct source of truth for every prompt sent to Cursor — components were built one at a time, each referencing the relevant user story and component inventory. The style guide was generated and WCAG AA checked separately, then applied to the project in a single Cursor prompt once the component structure was complete.
