# TaskFlow Dashboard

A clean, high-performance, responsive **landscape SaaS task management dashboard** built with **React**, **React Router DOM**, and **Plain CSS**. This application features an **empty initial user workspace**, **complete CRUD operations (Create, Read, Update, Delete)**, **task descriptions with character counters**, `localStorage` persistence, mock API integration, live search, filtering, frontend sorting, dashboard statistics, progress tracking, toast notifications, delete confirmation dialogs, dark mode, and accessibility best practices.

## Overview

TaskFlow Dashboard starts with a completely empty, user-controlled task workspace (`tasks = []`). Users can create, view, update, and delete their own tasks. Tasks support both a **Title** (required, max 150 chars) and a **Description** (optional, max 500 chars with live counter). Tasks are saved in `localStorage` under key `taskflow_tasks` and update statistics, progress, search indexing, and filter tab counts automatically upon editing.

---

## Edit / Update Task Feature

- **Edit Trigger**: `Edit Task` button on the Task Details page (`/tasks/:id`) and `Edit` button on dashboard task rows.
- **Inline Edit Form (`TaskDetails.jsx`)**:
  - **Task Title**: Text input (`maxlength="150"`, required, trimmed, `"Task title is required."` validation).
  - **Description**: Textarea (`maxlength="500"`, `min-height: 90px`, optional, character counter `{editDescription.length} / 500`).
  - **Status Selector**: Dropdown to toggle task completion between **Pending** and **Completed**.
  - **Buttons**: `Cancel` (discards unsaved changes with confirmation if modified) and `Save Changes` (disabled while PATCH request runs, displays `Saving...`).
- **API & Local Storage Architecture**:
  - `PATCH /todos/:id` API call sends supported Todo fields (`title`, `completed`) to JSONPlaceholder.
  - The API response is merged with the local description `{ ...updatedTask, description }`.
  - Commits updates to React state and `localStorage` (`taskflow_tasks`), showing a success toast (`✓ Task updated successfully`).

---

## Initial State & Local Storage Behavior

- **Fresh Dashboard Launch**:
  - `tasks = []`
  - Total: `0`, Pending: `0`, Completed: `0`, Completion Rate: `0%`
  - Progress: `0 of 0 tasks completed (0%)`
  - Display: `"No tasks yet" / "Create your first task to get started."`
- **User Task Lifecycle**:
  1. User submits title + description $\rightarrow$ `POST /todos` API call $\rightarrow$ task saved to React state & `localStorage` (`taskflow_tasks`).
  2. User edits task (title, description, or status) $\rightarrow$ `PATCH /todos/:id` API call $\rightarrow$ state & `localStorage` updated.
  3. User deletes task $\rightarrow$ `DELETE /todos/:id` API call $\rightarrow$ state & `localStorage` updated.
  4. User refreshes page $\rightarrow$ user's tasks and descriptions are restored from `localStorage`.

---

## Features

- **Landscape Dashboard Layout (Max-Width 1400px)**:
  - **Header**: Full-width header (`■ TaskFlow Dashboard`, subtitle, counter badge, dark mode toggle).
  - **4-Card Metric Grid**: Real-time cards for **Total Tasks**, **Pending**, **Completed**, and **Completion Rate**.
  - **2-Column Main Layout**:
    - **Left Main Panel (`2fr`)**: Add Task form (Title + Description), unified toolbar (Search, Filters, Sort), and task rows with Edit/Delete buttons.
    - **Right Side Panel (`1fr`)**: Sticky Task Progress overview panel with progress bar and pending/completed breakdown.
- **Complete CRUD Task Operations**:
  - **Create**: Add new tasks with title & optional description, live character counters, loading state (`Adding...`), and instant state update.
  - **Read**: View task list and single task details (`/tasks/:id`).
  - **Update**: Edit task title, description, and status (`PATCH /todos/:id`) with line-through visual emphasis and dynamic counter updates.
  - **Delete**: Remove tasks (`DELETE /todos/:id`) via a custom, keyboard-accessible confirmation modal with toast notifications.
- **Search Tasks**: Instant, case-insensitive title search with a quick reset button.
- **Task Filters**: Filter tasks by status (`All`, `Pending`, `Completed`) with dynamic count badges.
- **Frontend Sorting**: Sort tasks by `Newest`, `Oldest`, `A → Z`, `Z → A`, `Completed first`, and `Pending first`.
- **Toast Notifications**: Lightweight, auto-dismissing success (`✓`) and error (`✕`) notifications.
- **Delete Confirmation Modal**: Keyboard-accessible dialog (`Escape` key close, backdrop click handler, cancel & delete actions).
- **Dark Mode**: Header toggle (☀️ / 🌙) powered by CSS variables and persisted in `localStorage`.
- **Routing**: Client-side routing with React Router DOM (`/`, `/tasks/:id`, `*` 404 fallback).
- **Responsive Design**: Mobile-first responsive grid adapting smoothly across 320px, 375px, 768px, 1024px, and 1440px breakpoints.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React (v19) | UI Component Library |
| JavaScript (ES6+) | Application Logic & State Pipeline |
| React Router DOM (v7) | Client-Side Routing & Navigation |
| Plain CSS | Styling & Design System (Custom Variables, No UI Libraries) |
| Fetch API | Async HTTP Requests |
| JSONPlaceholder | Mock REST API |
| Vite | Dev Server & Production Build Tool |

---

## API Endpoints

Base URL: `https://jsonplaceholder.typicode.com`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos?_limit=10` | Available API helper for initial tasks |
| GET | `/todos/:id` | Fetch single task details |
| POST | `/todos` | Create a new task |
| PATCH | `/todos/:id` | Update task title and completion status |
| DELETE | `/todos/:id` | Delete a task |

---

## Installation & Setup

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run oxlint checks
npm run lint

# Build for production
npm run build
```

---

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ConfirmModal.jsx # Accessible delete confirmation modal
│   ├── EmptyState.jsx   # Handles 'No tasks yet' and 'No matching tasks' states
│   ├── ErrorState.jsx   # Error screen with retry button
│   ├── Header.jsx       # Header with brand, subtitle, counter, & dark mode toggle
│   ├── Loading.jsx      # Loading spinner
│   ├── ProgressBar.jsx  # Progress bar with breakdown numbers
│   ├── TaskForm.jsx     # Add task form with title, description & live char counter
│   ├── TaskItem.jsx     # Task row with checkbox, status pill, title, description preview, edit & delete buttons
│   ├── TaskList.jsx     # Task list container
│   ├── TaskSearch.jsx   # Live title search input
│   ├── TaskSort.jsx     # Frontend sort dropdown
│   ├── TaskStats.jsx    # 4 Metric cards (Total, Pending, Completed, Rate)
│   └── Toast.jsx        # Notification banner overlay
├── pages/               # Page components
│   ├── Dashboard.jsx    # Landscape SaaS Dashboard (/)
│   ├── NotFound.jsx     # 404 page
│   └── TaskDetails.jsx  # 2-column task details page with Edit Task inline form (/tasks/:id)
├── services/            # API Layer
│   └── taskApi.js       # Fetch API calls & error handlers
├── styles/              # Plain CSS stylesheets
│   ├── global.css       # Layout width (1400px), reset, dark mode variables
│   ├── components.css   # Form card, textarea, char-counter, dashboard grid, toolbar, stats, progress, modal
│   └── pages.css        # Page-level styles, TaskDetails grid, & task edit form
├── App.jsx              # App root with state management, localStorage persistence & routing
└── main.jsx             # React entry point
```

---

## Accessibility Features

- **Semantic HTML**: `<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, `<aside>`, `<ul>`, `<li>`, `<dl>`.
- **Form Labels**: `<label htmlFor="edit-task-title">`, `<label htmlFor="edit-task-description">`, and `<label htmlFor="edit-task-status">`.
- **ARIA Semantics**: `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-live="polite"`, `role="dialog"`, `aria-modal="true"`.
- **Keyboard Navigation**: Full keyboard accessibility including `Escape` key handler for modals and `Enter`/`Space` key navigation on task items.
- **Visible Focus Rings**: Distinct focus outlines on all interactive elements.

---

## License

This project was completed for the Frontend Engineer Coding Assignment.
