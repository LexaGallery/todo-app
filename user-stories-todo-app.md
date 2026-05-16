# User Stories — Todo App: Designer Track

**Role:** BMAD Architect  
**Document type:** User Stories  
**Status:** Draft v1.0  
**Source:** Component Inventory v1.0

---

## How to read these stories

Each story follows the format:

> As a [user], I want to [action], so that [outcome].

Acceptance criteria are UI-focused and written as observable, testable conditions. Interaction states (hover, focus, disabled, error) are called out explicitly where they affect the acceptance criteria.

Stories are grouped into two sets: **core flow stories** (CF-01 to CF-04) and **UI state stories** (US-01 to US-05).

---

## Core flow stories

---

### CF-01 — Create a todo

**As a user, I want to type a task description and submit it, so that a new todo appears in my list immediately.**

#### Acceptance criteria

**Input behaviour**
- The TextInput field is visible and focusable on page load without any user action required.
- The TextInput displays placeholder text (e.g. "Add a task…") when empty.
- The SubmitButton is disabled when the TextInput is empty or contains only whitespace.
- The SubmitButton becomes enabled as soon as the TextInput contains at least one non-whitespace character.
- Submitting via the Enter key produces the same result as clicking the SubmitButton.

**Submission**
- On submit, the SubmitButton enters a disabled state for the duration of the mock save operation.
- The TextInput is also disabled during submission so the user cannot edit mid-save.
- On successful save, the new TodoItem appears in the TodoList immediately — no page reload required.
- The new item renders at the top of the list (most recent first).
- On successful save, the TextInput clears and returns to its default (empty, enabled) state.
- If the list was in EmptyState before submission, it transitions to the Default (populated) state.

**Validation**
- If the user attempts to submit with only whitespace, the form does not submit and an inline error message appears below the TextInput.
- The inline error message is dismissed as soon as the user begins typing valid input.

**Failure path**
- If the mock save fails, the ErrorState is displayed in the TodoListArea.
- The TextInput retains its content so the user does not lose their draft.
- The SubmitButton returns to its enabled state so the user can retry.

**Interaction states**
- TextInput: default, focus (visible border or ring), filled, disabled (during save), error (inline message visible).
- SubmitButton: default, hover (visible change), active/pressed, disabled (visually distinct — not just greyed text).

---

### CF-02 — View todos

**As a user, I want to see all my tasks when I open the app, so that I have an immediate overview of what needs to be done.**

#### Acceptance criteria

**List rendering**
- When the app mounts, the TodoListArea enters the Loading state before any todos are shown.
- Once the mock fetch resolves with one or more todos, the TodoList is displayed with a TodoItem for every task.
- Todos are ordered newest first (by `createdAt` timestamp).
- The list is vertically scrollable if the number of items exceeds the available viewport height.

**TodoItem data**
- Each TodoItem displays the task description, completion status, and a human-readable creation timestamp.
- The creation timestamp is formatted as a relative or absolute time string (e.g. "2 hours ago" or "Today at 14:32").
- Completed and active todos are visually distinguishable at a glance without relying on colour alone (e.g. strikethrough, muted opacity, or icon change on the Checkbox).

**Responsive**
- On desktop (≥ 768px), each TodoItem renders all four elements — Checkbox, TodoText, Timestamp, DeleteButton — in a single row.
- On mobile (< 768px), the Timestamp may move below the TodoText or be hidden; the Checkbox and DeleteButton remain fully accessible.

**Interaction states**
- TodoItem: default, hover (subtle background or border change to indicate interactivity).

---

### CF-03 — Mark a todo as complete

**As a user, I want to check off a task, so that I can see at a glance what I have already done.**

#### Acceptance criteria

**Toggle behaviour**
- Clicking or activating the Checkbox on a TodoItem immediately toggles its `isComplete` state.
- The UI update is instant — there is no loading indicator or delay for this action.
- The action is fully reversible: clicking a checked Checkbox unchecks it and restores the active visual style.

**Completed visual style**
- When `isComplete` is true, the TodoText displays a strikethrough and/or a muted colour treatment.
- When `isComplete` is true, the Checkbox renders in its checked state with a visible indicator (e.g. tick, filled circle).
- The completed style is distinct enough to be immediately recognisable without requiring the user to read the text.

**Accessibility**
- The Checkbox is fully keyboard-operable (focusable and togglable via Space or Enter).
- The Checkbox has a visible focus ring when focused via keyboard.
- The Checkbox has an accessible label that identifies the associated task for screen readers.

**Interaction states**
- Checkbox: unchecked (default), checked (complete), hover (visible change on both checked and unchecked), focus (visible ring).

---

### CF-04 — Delete a todo

**As a user, I want to remove a task from my list, so that I can keep my list tidy and free of irrelevant items.**

#### Acceptance criteria

**Delete behaviour**
- Each TodoItem displays a DeleteButton.
- Clicking the DeleteButton removes the TodoItem from the list immediately — no confirmation dialog is shown in v1.
- There is no perceptible delay between clicking the button and the item disappearing.
- If the deleted item was the last todo in the list, the TodoListArea transitions to the EmptyState.

**DeleteButton visibility**
- The DeleteButton may be visually subtle in the default state (e.g. low-opacity icon).
- On hover of the parent TodoItem, the DeleteButton becomes clearly visible and actionable.
- The DeleteButton is always accessible via keyboard regardless of its default visual weight.

**Accessibility**
- The DeleteButton has an `aria-label` that identifies the specific task it will delete (e.g. "Delete 'Buy groceries'").
- The DeleteButton is focusable and activatable via keyboard.
- The DeleteButton has a visible focus ring when focused via keyboard.

**Interaction states**
- DeleteButton: default (subtle), hover (revealed/highlighted), active/pressed (brief visual feedback), disabled (briefly, during the mock delete operation if applicable).

---

## UI state stories

---

### US-01 — Loading state

**As a user, I want to see a clear loading indicator when the app is fetching my tasks, so that I know the app is working and have not been left with a blank screen.**

#### Acceptance criteria

- The LoadingState is displayed in the TodoListArea immediately when the app mounts, before the mock fetch resolves.
- The LoadingState uses a skeleton layout or spinner that reflects the shape of the eventual TodoList content (not a generic spinner with no context).
- The LoadingState feels considered and polished — it should not look like a temporary placeholder.
- The TodoInput (TextInput and SubmitButton) remains fully visible and interactive while the LoadingState is displayed.
- The LoadingState is automatically replaced by the appropriate next state (Default, Empty, or Error) once the mock fetch settles.
- The LoadingState is visible for a minimum of 800 ms and a maximum of 1200 ms in the mock implementation, to make it testable and observable.

**Interaction states**
- No interactive elements within the LoadingState itself.
- SubmitButton remains in its standard enabled/disabled state based on TextInput content during loading.

---

### US-02 — Empty state

**As a user, I want to see a helpful message when I have no tasks, so that I understand the list is empty by design and know what to do next.**

#### Acceptance criteria

- The EmptyState is displayed in the TodoListArea when the mock fetch resolves with zero todos.
- The EmptyState is also displayed when the last remaining todo is deleted.
- The EmptyState contains a short message that communicates the list is empty in an encouraging, non-error tone.
- The EmptyState includes a visual or textual prompt that directs the user towards the TodoInput to create their first task.
- The EmptyState does not contain a call-to-action button that duplicates the TodoInput — the prompt should direct attention upward, not add a second entry point.
- The TodoInput remains fully visible and interactive while the EmptyState is displayed.

**Interaction states**
- No interactive elements within the EmptyState itself.

---

### US-03 — Error state

**As a user, I want to see a clear error message and a way to retry when something goes wrong, so that I am not left stuck with a broken interface.**

#### Acceptance criteria

- The ErrorState is displayed in the TodoListArea when the mock fetch fails on app load.
- The ErrorState is also displayed when the mock save operation fails during todo creation.
- The ErrorState contains a short, plain-language error message — it must not expose technical details or stack traces.
- The ErrorState contains a RetryButton labelled "Try again" or equivalent.
- Clicking the RetryButton re-triggers the mock fetch and transitions the TodoListArea back to the LoadingState.
- While the retry is in progress, the RetryButton enters a disabled state to prevent duplicate requests.
- Once the retry resolves, the appropriate state (Default, Empty, or Error again) is shown.
- The TodoInput remains visible while the ErrorState is displayed. Its enabled/disabled state follows standard rules (enabled when the field has content).

**Interaction states**
- RetryButton: default, hover (visible change), active/pressed, disabled (during retry — visually distinct, not just reduced opacity alone).

---

### US-04 — Default (populated) state

**As a user, I want to see my full task list once it has loaded, so that I can manage my todos without any extra steps.**

#### Acceptance criteria

- The Default state is displayed when the mock fetch resolves with one or more todos.
- The Default state is also entered when the first todo is successfully created from the EmptyState.
- The TodoList renders all TodoItems in newest-first order.
- All four elements of each TodoItem — Checkbox, TodoText, Timestamp, DeleteButton — are present and functional.
- Active and completed todos are visually distinct without requiring the user to read individual items to tell the difference.
- The list is vertically scrollable when items overflow the viewport; the AppHeader and TodoInput remain fixed or sticky above the list during scroll.
- There is no maximum number of items imposed by the UI in v1.

**Interaction states**
- TodoItem: default, hover (background or border treatment indicating the row is interactive).
- All child component interaction states (Checkbox, DeleteButton) apply as defined in CF-03 and CF-04.

---

### US-05 — Interaction states (component-level)

**As a user, I want every interactive element to respond visibly to my actions, so that the interface feels live, reliable, and easy to use.**

#### Acceptance criteria

This story covers the cross-cutting interaction state requirements for all interactive components. It exists to ensure no component ships without its full set of states implemented.

**TextInput**
- Default: renders with placeholder text; no border emphasis.
- Focus: visible focus ring or border highlight; placeholder text disappears.
- Filled: no distinct visual beyond content being present; border may remain in focus state while typing.
- Disabled: visually muted; not focusable; cursor indicates non-interactivity.
- Error: inline error message visible below the field; field border or background indicates error state using a distinct colour or pattern that does not rely on colour alone.

**SubmitButton**
- Default: styled to indicate it is a primary action.
- Hover: visible background or border change.
- Active/pressed: brief downward or inward visual shift (scale or shadow change).
- Disabled: visually distinct from default and hover; cursor set to `not-allowed`; not activatable via keyboard.

**Checkbox**
- Default (unchecked): empty or outlined indicator.
- Checked (complete): filled or ticked indicator that clearly communicates the checked state.
- Hover: visible change on both checked and unchecked variants.
- Focus: visible focus ring meeting accessibility contrast requirements.

**DeleteButton**
- Default: icon visible but may be low-opacity or de-emphasised.
- Hover (on button or parent TodoItem): icon becomes fully visible and clearly actionable.
- Active/pressed: brief visual feedback.
- Disabled: muted; not activatable (used briefly during delete operation if applicable).
- Focus: visible focus ring; accessible via keyboard independently of the hover state.

**RetryButton**
- Default: styled as a secondary action.
- Hover: visible background or border change.
- Active/pressed: brief visual feedback.
- Disabled: visually muted; cursor set to `not-allowed`; used while retry is in progress.
- Focus: visible focus ring.

**General rules applying to all interactive components**
- No interactive component relies on colour alone to communicate its state.
- All focus rings must meet WCAG 2.1 AA contrast requirements.
- Cursor style must match interactivity: `pointer` for clickable elements, `text` for text inputs, `not-allowed` for disabled elements.
- State transitions must be immediate — no transition should introduce a perceptible delay between user action and visual feedback.
