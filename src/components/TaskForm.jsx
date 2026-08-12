import { useState } from 'react';
import { createTask } from '../services/taskApi';

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    const trimmed = title.trim();
    if (!trimmed) {
      setError('Please enter a task title.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const newTask = await createTask(trimmed);
      onTaskCreated(newTask);
      setTitle('');
    } catch (err) {
      setError('Failed to create task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="task-form-wrapper">
      <label htmlFor="task-input" className="task-form-label">
        Add a new task
      </label>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          id="task-input"
          type="text"
          className="task-form-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          autoComplete="off"
        />
        <button
          type="submit"
          className="btn-add"
          disabled={isSubmitting}
          aria-label="Add task"
        >
          {isSubmitting ? 'Adding...' : 'Add Task'}
        </button>
      </form>
      {error && (
        <p className="task-form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default TaskForm;
