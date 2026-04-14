# Collaborative Task Manager (Time-Travel State)

A task manager built with React + TypeScript that supports parent-child task relationships and full undo/redo via a time-travel history slider.

## Features

- Create tasks with an optional parent task
- Update task status: `todo` → `in-progress` → `done`
- Delete tasks — children are detached (not deleted) and become root tasks
- Undo / Redo buttons
- History slider to scrub to any point in state history

## State Model

State is a flat map of `id → Task` snapshots stored in a `history` array with a `historyIndex` pointer.

```ts
type TaskMap = Record<string, Task>

// history: TaskMap[]
// historyIndex: number  ← pointer into history
```

Every write (add, update, delete) pushes a new snapshot onto the history stack and trims any forward history. Undo/redo/slider simply move the pointer — no mutation, no replay.

## Dependency Strategy

When a parent task is deleted or undone out of existence, its children are **detached** — their `parentId` is set to `null` and they become root-level tasks. No data is lost.

This reconciliation runs on every render:

```ts
const reconciledTasks = Object.fromEntries(
  Object.values(tasks).map(t => [
    t.id,
    t.parentId && !tasks[t.parentId] ? { ...t, parentId: null } : t,
  ])
);
```

## Project Structure

```
src/
├── types.ts                      # Task, TaskMap, AppState types
├── store.ts                      # useTaskStore hook — all state logic
├── App.tsx                       # Root component
├── App.css                       # Styles
└── components/
    ├── TaskForm.tsx              # Add task form
    ├── TaskList.tsx              # Recursive task tree
    └── TimeTravelSlider.tsx      # Undo/redo + history slider
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

## Tech Stack

- React 19
- TypeScript
- Vite

## What I Would Improve Next

- Persist history to `localStorage` so state survives page refresh
- Allow deeper nesting in the parent selector (currently only root tasks are selectable)
- Keyboard shortcuts: `Ctrl+Z` undo, `Ctrl+Y` redo
- Drag-and-drop task reordering
