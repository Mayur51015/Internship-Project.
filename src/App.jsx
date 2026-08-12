import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import TaskDetails from './pages/TaskDetails';
import NotFound from './pages/NotFound';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';
import { getTasks, deleteTask } from './services/taskApi';
import './styles/global.css';
import './styles/components.css';
import './styles/pages.css';

function AppRoutes() {
  const navigate = useNavigate();

  // Tasks state initialized from localStorage (defaults to empty array [])
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('taskflow_tasks');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      localStorage.removeItem('taskflow_tasks');
    }
    return [];
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Theme state persisted in localStorage
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('taskflow_theme') || 'light';
  });

  // Toast notification state
  const [toast, setToast] = useState(null);

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    task: null,
    source: 'dashboard',
  });
  const [isDeleting, setIsDeleting] = useState(false);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('taskflow_theme', theme);
  }, [theme]);

  // Synchronize tasks to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
    } catch {
      // Ignore quota error if storage is full
    }
  }, [tasks]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch {
      setError('Unable to load tasks.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleTaskCreated = useCallback((newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const handleUpdate = useCallback((id, updates) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
    showToast('Task updated successfully', 'success');
  }, [showToast]);

  const handleDelete = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const handleOpenDeleteModal = useCallback((task, source = 'dashboard') => {
    setDeleteModal({ isOpen: true, task, source });
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    if (!isDeleting) {
      setDeleteModal({ isOpen: false, task: null, source: 'dashboard' });
    }
  }, [isDeleting]);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteModal.task || isDeleting) return;

    setIsDeleting(true);
    const targetTask = deleteModal.task;
    const sourcePage = deleteModal.source;

    try {
      await deleteTask(targetTask.id);
      handleDelete(targetTask.id);
      showToast('Task deleted successfully', 'success');
      setDeleteModal({ isOpen: false, task: null, source: 'dashboard' });
      if (sourcePage === 'details') {
        navigate('/');
      }
    } catch {
      showToast('Failed to delete task', 'error');
    } finally {
      setIsDeleting(false);
    }
  }, [deleteModal, isDeleting, handleDelete, showToast, navigate]);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              tasks={tasks}
              isLoading={isLoading}
              error={error}
              theme={theme}
              onToggleTheme={toggleTheme}
              onRetry={fetchTasks}
              onTaskCreated={handleTaskCreated}
              onUpdate={handleUpdate}
              onDeleteTrigger={handleOpenDeleteModal}
              showToast={showToast}
            />
          }
        />
        <Route
          path="/tasks/:id"
          element={
            <TaskDetails
              tasks={tasks}
              theme={theme}
              onToggleTheme={toggleTheme}
              onUpdate={handleUpdate}
              onDeleteTrigger={handleOpenDeleteModal}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <ConfirmModal
        isOpen={deleteModal.isOpen}
        taskTitle={deleteModal.task?.title}
        isConfirming={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCloseDeleteModal}
      />

      <Toast toast={toast} onClose={hideToast} />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;



