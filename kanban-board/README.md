# Drift — Kanban Task Board

A responsive Kanban board for managing tasks across three stages — **To Do**, **In Progress**, and **Completed** — with native drag-and-drop, inline editing, and persistence to `localStorage`. Built with React + Vite.

![Kanban board screenshot](docs/screenshot-desktop.png)

## Features

- Three-column board: To Do, In Progress, Completed
- Create tasks with a title, description, priority, and optional due date
- Edit or delete any task
- Drag and drop tasks between columns, and reorder within a column, using the native HTML5 Drag and Drop API (no extra libraries)
- Live task counts per column
- Tasks persist to `localStorage`, so the board survives a refresh
- Responsive layout: three columns side by side on desktop, stacked on mobile
- Keyboard-accessible modal (focus trap on open, `Esc` to close) and visible focus states throughout

## Tech stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/) for dev server and build
- Plain CSS (custom properties for theming, no CSS framework)
- No drag-and-drop library — implemented with the browser's native DnD events

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (bundled with Node)

### Setup

```bash
# Clone the repo
git clone https://github.com/<your-username>/kanban-task-board.git
cd kanban-task-board

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview   # serve the production build locally to sanity-check it
```

The production build is written to `dist/`.

## Project structure

```
kanban-board/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # Board state, drag-and-drop logic, CRUD handlers
│   ├── index.css              # Design tokens and all styling
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Column.jsx         # A single column, its list of cards, "Add a task"
│   │   ├── TaskCard.jsx       # A single draggable task card
│   │   └── TaskModal.jsx      # Create/edit form, shown as a modal
│   └── hooks/
│       └── useLocalStorage.js # Generic hook that syncs state to localStorage
└── README.md
```

## How the drag-and-drop works

Each `TaskCard` is `draggable`. On `dragstart` the task's id is stored both in component state and in the native `dataTransfer` payload. Columns and cards listen for `dragover`/`drop`; dropping on a column appends the task to the end of that column, and dropping on top of another card inserts it at that card's position, letting you reorder within a column as well as move between columns. State updates are handled with a single `tasks` array (each task carries a `columnId`), so moving a task is just updating that field and its position in the array.

## How tasks are persisted

`useLocalStorage` is a small wrapper around `useState` that reads its initial value from `localStorage` on mount and writes back on every change via `useEffect`. Task data lives under the `kanban:tasks` key as JSON.

## Testing notes

Manually verified:
- Creating, editing, and deleting tasks in each column
- Dragging tasks between all three columns and reordering within a column
- Task counts update immediately on every change
- Data survives a page reload (localStorage persistence)
- Layout at desktop (1280px) and mobile (390px) widths
- Keyboard: tab order through the modal, `Esc` closes it, visible focus rings on all interactive elements

## License

MIT — use this however you'd like.
