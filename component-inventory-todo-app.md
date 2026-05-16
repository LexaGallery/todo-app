# Component Inventory — Todo App: Designer Track

**Role:** BMAD Architect  
**Document type:** Component Inventory  
**Status:** Draft v1.0  
**Source:** Project Brief v1.0

---

## Overview

This inventory defines every screen, UI component, and user flow required to deliver the Todo App prototype. It is the authoritative reference for component scope. Nothing should be built that is not listed here; nothing listed here should be omitted.

The app is a single-screen application. There are no routes or page transitions. All interactions occur in-place on one view, with UI state driving what the user sees.

---

## 1. Screens

### 1.1 Main Screen

The only screen in the application. It is responsible for rendering all four core flows and all five UI states. Layout adapts between desktop and mobile breakpoints.

| Region | Description |
|--------|-------------|
| Header | App title and persistent branding area |
| Input area | Form for creating a new todo |
| Todo list area | Scrollable list of todo items, or a state view (empty / loading / error) |

---

## 2. UI states

These are screen-level states that replace or modify the todo list area. All five are required deliverables.

| State | Trigger | What renders in the list area |
|-------|---------|-------------------------------|
| Loading | App first mounts; mock fetch in progress | Loading skeleton or spinner |
| Empty | Fetch resolves with zero todos | Empty state message and prompt to create |
| Default | One or more todos exist | Full todo list |
| Error | Mock fetch or save operation fails | Error message with a retry affordance |
| Interaction | User hovers, focuses, or clicks any interactive element | Component-level state change (see Section 4) |

---

## 3. Component hierarchy

```
App
└── MainScreen
    ├── AppHeader
    ├── TodoInput
    │   ├── TextInput
    │   └── SubmitButton
    └── TodoListArea
        ├── LoadingState
        ├── EmptyState
        ├── ErrorState
        └── TodoList
            └── TodoItem (× n)
                ├── Checkbox
                ├── TodoText
                ├── Timestamp
                └── DeleteButton
```

---

## 4. Component specifications

### 4.1 AppHeader

Renders the application title. Static in v1.

| Property | Value |
|----------|-------|
| Content | App name / wordmark |
| Interactivity | None |
| States | Default only |
| Responsive | Title may truncate on narrow viewports |

---

### 4.2 TodoInput

The form used to create a new todo. Persists on screen regardless of list state (including empty and error).

| Property | Value |
|----------|-------|
| Children | TextInput, SubmitButton |
| Behaviour | On submit: validates input is non-empty, calls create handler, clears field on success |
| States | Default, active (field focused), submitting (button disabled), error (inline validation message) |
| Responsive | Stacks or collapses gracefully on mobile |

#### 4.2.1 TextInput

| Property | Value |
|----------|-------|
| Type | Single-line text field |
| Placeholder | Prompt copy (e.g. "Add a task…") |
| Max length | TBD by stories; suggest 200 characters |
| States | Default, focus, filled, disabled (during submit), error |
| Validation | Must not be empty or whitespace-only on submit |

#### 4.2.2 SubmitButton

| Property | Value |
|----------|-------|
| Label | "Add" or icon equivalent |
| States | Default, hover, active (pressed), disabled (when field is empty or during submit) |
| Behaviour | Disabled when TextInput is empty; triggers submit on click or Enter key |

---

### 4.3 TodoListArea

Container that renders exactly one of four child views depending on app state: LoadingState, EmptyState, ErrorState, or TodoList.

| Property | Value |
|----------|-------|
| Children | LoadingState, EmptyState, ErrorState, TodoList |
| Behaviour | Switches child based on current data-fetch and list state |
| States | Loading, empty, error, populated |

---

### 4.4 LoadingState

Displayed while the mock data fetch is in progress.

| Property | Value |
|----------|-------|
| Content | Skeleton rows or spinner — must feel considered, not placeholder |
| Duration | Driven by mock delay (suggest 800–1200 ms) |
| Interactivity | None; TodoInput remains active |

---

### 4.5 EmptyState

Displayed when the fetch resolves successfully but the todo list is empty.

| Property | Value |
|----------|-------|
| Content | Illustrative message and a prompt directing the user to the input |
| Interactivity | None; TodoInput remains active |
| Tone | Encouraging, not an error |

---

### 4.6 ErrorState

Displayed when the mock fetch or a save operation fails.

| Property | Value |
|----------|-------|
| Content | Error message and a retry button |
| Interactivity | Retry button re-triggers the mock fetch |
| States | Default, retry-loading (button disabled while retrying) |

#### 4.6.1 RetryButton

| Property | Value |
|----------|-------|
| Label | "Try again" or equivalent |
| States | Default, hover, active, disabled (during retry) |
| Behaviour | Re-triggers mock fetch; transitions area back to LoadingState |

---

### 4.7 TodoList

Renders the ordered list of TodoItem components when one or more todos exist.

| Property | Value |
|----------|-------|
| Children | TodoItem × n |
| Order | Creation order (newest first or oldest first — to be defined in stories) |
| Scroll | Vertically scrollable if list exceeds viewport |
| Interactivity | Delegates to each TodoItem |

---

### 4.8 TodoItem

Represents a single task. The core interactive unit of the application.

| Property | Value |
|----------|-------|
| Data | description (string), isComplete (boolean), createdAt (timestamp) |
| Children | Checkbox, TodoText, Timestamp, DeleteButton |
| States | Active, completed, hover, focused, deleting (brief exit animation optional) |
| Behaviour | Completed items are visually distinct (e.g. muted colour, strikethrough on text) |

#### 4.8.1 Checkbox

| Property | Value |
|----------|-------|
| Type | Toggle — marks todo complete or incomplete |
| States | Unchecked (default), checked (complete), hover, focus |
| Behaviour | Toggles `isComplete` on the parent todo immediately |
| Accessibility | Must be keyboard-operable; requires visible focus state |

#### 4.8.2 TodoText

| Property | Value |
|----------|-------|
| Content | The task description string |
| States | Active (default), completed (visually distinct — e.g. strikethrough or muted) |
| Overflow | Truncate or wrap gracefully on narrow viewports |

#### 4.8.3 Timestamp

| Property | Value |
|----------|-------|
| Content | Human-readable creation time (e.g. "Today at 14:32" or relative "2 hours ago") |
| Format | To be defined in stories |
| States | Default only |
| Responsive | May hide on the narrowest mobile breakpoint if space is critical |

#### 4.8.4 DeleteButton

| Property | Value |
|----------|-------|
| Label | Icon only (e.g. trash icon); accessible label required |
| States | Default (may be visually subtle), hover (revealed or highlighted), active (pressed), disabled (during delete operation) |
| Behaviour | Removes the todo immediately from the list on click; no confirmation dialog in v1 |
| Accessibility | Requires `aria-label` with todo description for screen readers |

---

## 5. User flows

### Flow 1 — Create a todo

1. User types a description into TextInput.
2. SubmitButton becomes enabled.
3. User submits (clicks button or presses Enter).
4. SubmitButton enters disabled/submitting state.
5. Mock save resolves successfully.
6. New TodoItem appears at the top (or bottom) of TodoList.
7. TextInput clears and returns to default state.
8. If list was previously in EmptyState, it transitions to Default.

**Failure path:** Mock save fails → ErrorState renders in list area; TextInput content is preserved.

---

### Flow 2 — View todos

1. App mounts → TodoListArea renders LoadingState.
2. Mock fetch resolves.
   - Zero results → EmptyState.
   - One or more results → TodoList with all TodoItems rendered.
3. Each TodoItem displays description, completion status, and formatted timestamp.

**Failure path:** Mock fetch fails → ErrorState with RetryButton.

---

### Flow 3 — Mark a todo as complete

1. User clicks or keyboards the Checkbox on a TodoItem.
2. `isComplete` toggles immediately (optimistic update).
3. TodoItem visual state updates: TodoText enters completed style; Checkbox enters checked state.
4. Action is reversible — clicking again unchecks.

**Failure path:** Not required in v1 (mock operations do not fail for toggle actions, unless stories specify otherwise).

---

### Flow 4 — Delete a todo

1. User clicks DeleteButton on a TodoItem.
2. TodoItem is removed from the list immediately.
3. If the deleted item was the last todo, list transitions to EmptyState.

**Failure path:** Not required in v1 (mock delete is always successful, unless stories specify otherwise).

---

## 6. Interaction state matrix

Every interactive component must implement the states marked ✓ below.

| Component | Default | Hover | Focus | Active | Disabled | Checked/Complete |
|-----------|---------|-------|-------|--------|----------|-----------------|
| TextInput | ✓ | ✓ | ✓ | — | ✓ | — |
| SubmitButton | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| Checkbox | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| DeleteButton | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| RetryButton | ✓ | ✓ | ✓ | ✓ | ✓ | — |

---

## 7. Responsive behaviour

| Breakpoint | Behaviour |
|------------|-----------|
| Desktop (≥ 768px) | TodoInput renders as a single row (text field + button side by side). TodoItem shows all four child elements in a single row. |
| Mobile (< 768px) | TodoInput may stack vertically. Timestamp may be hidden or moved below TodoText. DeleteButton remains accessible. |

---

## 8. What this inventory does not cover

The following are intentionally deferred. The component architecture above must not prevent them, but no spec or implementation work is required now.

- Filtering or sorting controls
- Priority indicators or labels
- Deadline / due date display
- Notification badges
- Authentication or user profile components
- Multi-list or category grouping
