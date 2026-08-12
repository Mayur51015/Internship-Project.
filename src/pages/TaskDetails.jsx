import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { getTask, deleteTask } from '../services/taskApi';

function TaskDetails({ tasks, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // First check local state for the task
    const localTask = tasks.find((t) => String(t.id) === id);
    if (localTask) {
      setTask(localTask);
      setIsLoading(false);
      return;
    }

    // Otherwise fetch from API
    async function fetchTask() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getTask(id);
        setTask(data);
      } catch (err) {
        setError('Unable to load task details.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchTask();
  }, [id, tasks]);

  async function handleDelete() {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      await deleteTask(task.id);
      onDelete(task.id);
      navigate('/');
    } catch (err) {
      alert('Failed to delete task. Please try again.');
      setIsDeleting(false);
    }
  }

  function handleBack() {
    navigate('/');
  }

  if (isLoading) {
    return (
      <main className="app-container task-details-page">
        <Loading message="Loading task details..." />
      </main>
    );
  }

  if (error || !task) {
    return (
      <main className="app-container task-details-page">
        <nav className="task-details-nav">
          <button className="btn-back" onClick={handleBack} type="button">
            ← Back to Dashboard
          </button>
        </nav>
        <ErrorState
          message={error || 'Task not found.'}
          detail="The task you are looking for does not exist or could not be loaded."
          onRetry={!error ? undefined : () => window.location.reload()}
        />
      </main>
    );
  }

  return (
    <main className="app-container task-details-page">
      <nav className="task-details-nav">
        <button className="btn-back" onClick={handleBack} type="button">
          ← Back to Dashboard
        </button>
      </nav>

      <article className="task-details-card">
        <div className="task-details-header">
          <h1 className="task-details-title">{task.title}</h1>
          <span
            className={`task-details-badge ${
              task.completed
                ? 'task-details-badge--completed'
                : 'task-details-badge--pending'
            }`}
            aria-label={`Status: ${task.completed ? 'Completed' : 'Pending'}`}
          >
            {task.completed ? '✓ Completed' : '○ Pending'}
          </span>
        </div>

        <dl className="task-details-meta">
          <dt className="task-details-label">Task ID</dt>
          <dd className="task-details-value">{task.id}</dd>

          <dt className="task-details-label">User ID</dt>
          <dd className="task-details-value">{task.userId}</dd>

          <dt className="task-details-label">Status</dt>
          <dd className="task-details-value">
            {task.completed ? 'Completed' : 'Pending'}
          </dd>
        </dl>

        <div className="task-details-description">
          <p className="task-details-description-label">Description</p>
          <p className="task-details-description-text">
            No description available for this task.
          </p>
        </div>

        <div className="task-details-actions">
          <button
            className="btn-delete-detail"
            onClick={handleDelete}
            disabled={isDeleting}
            type="button"
            aria-label={`Delete task "${task.title}"`}
          >
            {isDeleting ? 'Deleting...' : 'Delete Task'}
          </button>
        </div>
      </article>
    </main>
  );
}

export default TaskDetails;
