import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { getTask, updateTask } from '../services/taskApi';

function TaskDetails({
  tasks,
  theme,
  onToggleTheme,
  onUpdate,
  onDeleteTrigger,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    // First check local state for the task
    const localTask = tasks.find((t) => String(t.id) === String(id));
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
      } catch {
        setError('Unable to load task details.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchTask();
  }, [id, tasks]);

  async function handleToggleStatus() {
    if (!task || isUpdating) return;

    const newCompletedState = !task.completed;
    setIsUpdating(true);
    try {
      await updateTask(task.id, { completed: newCompletedState });
      setTask((prev) => ({ ...prev, completed: newCompletedState }));
      if (onUpdate) {
        onUpdate(task.id, { completed: newCompletedState });
      }
    } catch {
      alert('Failed to update task status.');
    } finally {
      setIsUpdating(false);
    }
  }

  function handleDeleteClick() {
    if (task && onDeleteTrigger) {
      onDeleteTrigger(task, 'details');
    }
  }

  function handleBack() {
    navigate('/');
  }

  if (isLoading) {
    return (
      <>
        <Header tasks={tasks} theme={theme} onToggleTheme={onToggleTheme} />
        <main className="app-container task-details-page">
          <Loading message="Loading task details..." />
        </main>
      </>
    );
  }

  if (error || !task) {
    return (
      <>
        <Header tasks={tasks} theme={theme} onToggleTheme={onToggleTheme} />
        <main className="app-container task-details-page">
          <nav className="task-details-nav">
            <button className="btn-back" onClick={handleBack} type="button">
              ← Back to Tasks
            </button>
          </nav>
          <ErrorState
            message={error || 'Task not found.'}
            detail="The task you are looking for does not exist or could not be loaded."
          />
        </main>
      </>
    );
  }

  return (
    <>
      <Header tasks={tasks} theme={theme} onToggleTheme={onToggleTheme} />
      <main className="app-container task-details-page">
        <nav className="task-details-nav">
          <button className="btn-back" onClick={handleBack} type="button">
            ← Back to Tasks
          </button>
        </nav>

        <article className="task-details-card">
          <header className="task-details-top">
            <h1 className="task-details-heading">Task Details</h1>
          </header>

          <div className="task-details-grid">
            {/* Task Information Panel */}
            <div className="task-details-info-panel">
              <h2 className="panel-title">Task Information</h2>
              <dl className="info-list">
                <div className="info-item">
                  <dt className="info-label">Task ID</dt>
                  <dd className="info-value">{task.id}</dd>
                </div>
                <div className="info-item">
                  <dt className="info-label">User ID</dt>
                  <dd className="info-value">{task.userId || 1}</dd>
                </div>
                <div className="info-item">
                  <dt className="info-label">Title</dt>
                  <dd className="info-value info-value--title">{task.title}</dd>
                </div>
              </dl>
            </div>

            {/* Task Status Panel */}
            <div className="task-details-status-panel">
              <h2 className="panel-title">Task Status</h2>
              <button
                type="button"
                className={`task-details-badge ${
                  task.completed
                    ? 'task-details-badge--completed'
                    : 'task-details-badge--pending'
                }`}
                onClick={handleToggleStatus}
                disabled={isUpdating}
                title="Click to toggle status"
                aria-label={`Status: ${task.completed ? 'Completed' : 'Pending'}. Click to toggle.`}
              >
                {isUpdating
                  ? 'Updating...'
                  : task.completed
                  ? '✓ Completed'
                  : '● Pending'}
              </button>
            </div>
          </div>

          <div className="task-details-description">
            <h2 className="panel-title">Description</h2>
            <p className="task-details-description-text">
              {task.description && task.description.trim().length > 0
                ? task.description
                : 'No description provided.'}
            </p>
          </div>

          <div className="task-details-actions">
            <button className="btn-back" onClick={handleBack} type="button">
              ← Back to Tasks
            </button>
            <button
              className="btn-delete-detail"
              onClick={handleDeleteClick}
              type="button"
              aria-label={`Delete task "${task.title}"`}
            >
              Delete Task
            </button>
          </div>
        </article>
      </main>
    </>
  );
}

export default TaskDetails;



