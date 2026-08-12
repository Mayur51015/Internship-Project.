# TaskFlow Dashboard

A clean, responsive task management dashboard built with React, React Router DOM, and plain CSS. This application demonstrates full CRUD operations, API integration, and modern frontend best practices.

## Overview

TaskFlow Dashboard is a single-page application that allows users to create, view, complete/uncomplete, and delete tasks. It integrates with the JSONPlaceholder REST API for backend simulation and maintains local state consistency throughout the session.

## Features

- **Task Listing** — Fetches and displays tasks from the JSONPlaceholder API
- **Add Task** — Create new tasks with form validation and loading states
- **Complete / Uncomplete Task** — Toggle task completion with visual feedback (line-through, reduced opacity)
- **Delete Task** — Remove tasks from the list with confirmation via API
- **Task Details** — View full task information on a dedicated detail page
- **Routing** — Client-side routing with React Router DOM (`/`, `/tasks/:id`, 404 fallback)
- **Loading States** — Spinner and message for all async operations
- **Error Handling** — Graceful error display with retry buttons for failed requests
- **Empty States** — Professional empty state when no tasks exist
- **Responsive Design** — Mobile-first design tested at multiple breakpoints
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation, visible focus states

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI library |
| JavaScript (ES6+) | Application logic |
| React Router DOM | Client-side routing |
| Plain CSS | Styling (no frameworks) |
| Fetch API | HTTP requests |
| JSONPlaceholder | Mock REST API |
| Vite | Build tool and dev server |

## API

Base URL: `https://jsonplaceholder.typicode.com`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos?_limit=10` | Fetch initial tasks |
| GET | `/todos/:id` | Fetch single task details |
| POST | `/todos` | Create a new task |
| PATCH | `/todos/:id` | Update task completion status |
| DELETE | `/todos/:id` | Delete a task |

## JSONPlaceholder Limitation

JSONPlaceholder is a **mock API**. While POST, PATCH, and DELETE requests return successful responses, they **do not permanently persist changes** on the server.

To handle this:
- All mutations (create, update, delete) are reflected in **React local state** immediately after a successful API response.
- The UI stays consistent within the current session.
- On page refresh, the initial 10 tasks are re-fetched from the API, and locally-created tasks are lost.
- Deleted task IDs are tracked to prevent re-appearing after refresh during the same session.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The development server starts at `http://localhost:5173` by default.

## Production Build

```bash
npm run build
```

The production build is output to the `dist/` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── EmptyState.jsx   # Empty list display
│   ├── ErrorState.jsx   # Error display with retry
│   ├── Header.jsx       # App header with task counter
│   ├── Loading.jsx      # Loading spinner
│   ├── TaskForm.jsx     # Add task form
│   ├── TaskItem.jsx     # Individual task row
│   └── TaskList.jsx     # Task list container
├── pages/               # Route-level page components
│   ├── Dashboard.jsx    # Main dashboard (/)
│   ├── NotFound.jsx     # 404 page
│   └── TaskDetails.jsx  # Task detail view (/tasks/:id)
├── services/            # API abstraction layer
│   └── taskApi.js       # All API calls
├── styles/              # Plain CSS stylesheets
│   ├── global.css       # CSS variables, reset, layout
│   ├── components.css   # Component-level styles
│   └── pages.css        # Page-level styles
├── App.jsx              # Root component with routing
└── main.jsx             # Application entry point
```

## Responsive Design

The application is designed mobile-first and tested at the following breakpoints:

| Width | Target |
|---|---|
| 320px | Small phones |
| 375px | Standard phones |
| 768px | Tablets |
| 1024px | Small laptops |
| 1440px | Desktop |

Key responsive behaviors:
- Task form stacks vertically on small screens
- Task items remain readable with word-wrapping for long titles
- Header wraps gracefully on narrow screens
- Task details card adapts padding and grid layout
- No horizontal scrolling at any breakpoint

## Accessibility

- Semantic HTML elements (`<header>`, `<main>`, `<nav>`, `<article>`, `<ul>`, `<li>`)
- Proper `<label>` elements for form inputs
- ARIA labels for icon-only and contextual buttons
- `aria-live` regions for dynamic content (counter, loading states)
- `role="alert"` for error messages
- Visible focus states on all interactive elements
- Keyboard navigable task items
- Line-through text decoration (not color alone) for completed tasks
- Disabled state communicated visually and via HTML attribute

## License

This project was built as a frontend coding assignment.
