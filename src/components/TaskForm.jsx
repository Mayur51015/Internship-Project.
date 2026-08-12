import { useState } from 'react';
import { createTask } from '../services/taskApi';

function TaskForm({ onTaskCreated, showToast }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Task title is required.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const trimmedDescription = description.trim();

    try {
      // 1. Send supported fields to JSONPlaceholder
      const apiTask = await createTask(trimmedTitle);

      // 2. Combine API task + local description
      const fullTask = {
        ...apiTask,
        description: trimmedDescription,
      };

      onTaskCreated(fullTask);
      setTitle('');
      setDescription('');

      if (showToast) {
        showToast('Task created successfully', 'success');
      }
    } catch {
      setError('Failed to create task. Please try again.');
      if (showToast) {
        showToast('Failed to create task', 'error');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="task-form-card">
      <h2 className="task-form-heading">Add a new task</h2>

      <form className="task-form-stacked" onSubmit={handleSubmit}>
        <div className="form-group">
          <div className="form-label-row">
            <label htmlFor="task-title" className="form-label">
              Task title <span className="required-star">*</span>
            </label>
            <span className="char-counter">{title.length} / 150</span>
          </div>
          <input
            id="task-title"
            type="text"
            className="form-input"
            placeholder="What needs to be done?"
            maxLength={150}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            disabled={isSubmitting}
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <div className="form-label-row">
            <label htmlFor="task-description" className="form-label">
              Description
            </label>
            <span className="char-counter">{description.length} / 500</span>
          </div>
          <textarea
            id="task-description"
            className="form-textarea"
            placeholder="Add more details about this task..."
            maxLength={500}
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        {error && (
          <p className="task-form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn-add"
            disabled={isSubmitting}
            aria-label="Add Task"
          >
            {isSubmitting ? 'Adding...' : 'Add Task'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;


