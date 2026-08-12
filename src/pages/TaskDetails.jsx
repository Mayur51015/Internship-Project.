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

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCompleted, setEditCompleted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editError, setEditError] = useState('');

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

  function handleStartEdit() {
    if (!task) return;
    setEditTitle(task.title || '');
    setEditDescription(task.description || '');
    setEditCompleted(task.completed || false);
    setEditError('');
    setIsEditing(true);
  }

  function handleCancelEdit() {
    const hasChanges =
      editTitle !== (task.title || '') ||
      editDescription !== (task.description || '') ||
      editCompleted !== (task.completed || false);

    if (hasChanges) {
      const confirmDiscard = window.confirm(
        'You have unsaved changes. Discard them?'
      );
      if (!confirmDiscard) return;
    }

    setIsEditing(false);
    setEditError('');
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!task || isSaving) return;

    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) {
      setEditError('Task title is required.');
      return;
    }

    setEditError('');
    setIsSaving(true);

    const trimmedDescription = editDescription.trim();

    try {
      // Send supported fields to JSONPlaceholder
      await updateTask(task.id, {
        title: trimmedTitle,
        completed: editCompleted,
      });

      const updatedTaskObj = {
        ...task,
        title: trimmedTitle,
        completed: editCompleted,
        description: trimmedDescription,
      };

      setTask(updatedTaskObj);

      if (onUpdate) {
        onUpdate(task.id, {
          title: trimmedTitle,
          completed: editCompleted,
          description: trimmedDescription,
        });
      }

      setIsEditing(false);
    } catch {
      setEditError('Failed to update task. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggleStatus() {
    if (!task || isUpdating || isEditing) return;

    const newCompletedState = !task.completed;
    setIsUpdating(true);
    try {
      await updateTask(task.id, { completed: newCompletedState });
      const updated = { ...task, completed: newCompletedState };
      setTask(updated);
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
            <h1 className="task-details-heading">
              {isEditing ? 'Edit Task' : 'Task Details'}
            </h1>
          </header>

          {isEditing ? (
            /* --- EDIT FORM VIEW --- */
            <form className="task-edit-form" onSubmit={handleSaveEdit}>
              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor="edit-task-title" className="form-label">
                    Task Title <span className="required-star">*</span>
                  </label>
                  <span className="char-counter">{editTitle.length} / 150</span>
                </div>
                <input
                  id="edit-task-title"
                  type="text"
                  className="form-input"
                  maxLength={150}
                  value={editTitle}
                  onChange={(e) => {
                    setEditTitle(e.target.value);
                    if (editError) setEditError('');
                  }}
                  disabled={isSaving}
                  autoComplete="off"
                />
              </div>

              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor="edit-task-description" className="form-label">
                    Description
                  </label>
                  <span className="char-counter">{editDescription.length} / 500</span>
                </div>
                <textarea
                  id="edit-task-description"
                  className="form-textarea"
                  maxLength={500}
                  rows={4}
                  placeholder="Add more details about this task..."
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  disabled={isSaving}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-task-status" className="form-label">
                  Status
                </label>
                <select
                  id="edit-task-status"
                  className="form-select"
                  value={editCompleted ? 'completed' : 'pending'}
                  onChange={(e) => setEditCompleted(e.target.value === 'completed')}
                  disabled={isSaving}
                >
                  <option value="pending">● Pending</option>
                  <option value="completed">✓ Completed</option>
                </select>
              </div>

              {editError && (
                <p className="task-form-error" role="alert">
                  {editError}
                </p>
              )}

              <div className="task-edit-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-save"
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            /* --- NORMAL DETAILS VIEW --- */
            <>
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
                <div className="task-details-left-actions">
                  <button className="btn-back" onClick={handleBack} type="button">
                    ← Back to Tasks
                  </button>
                  <button
                    className="btn-edit-detail"
                    onClick={handleStartEdit}
                    type="button"
                    aria-label={`Edit task "${task.title}"`}
                  >
                    Edit Task
                  </button>
                </div>
                <button
                  className="btn-delete-detail"
                  onClick={handleDeleteClick}
                  type="button"
                  aria-label={`Delete task "${task.title}"`}
                >
                  Delete Task
                </button>
              </div>
            </>
          )}
        </article>
      </main>
    </>
  );
}

export default TaskDetails;




