import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateTask } from '../services/taskApi';

function TaskItem({ task, onUpdate, onDeleteTrigger }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const navigate = useNavigate();

  async function handleToggle(e) {
    e.stopPropagation();
    if (isUpdating) return;

    setIsUpdating(true);
    try {
      await updateTask(task.id, { completed: !task.completed });
      onUpdate(task.id, { completed: !task.completed });
    } catch {
      alert('Failed to update task. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  }

  function handleDeleteClick(e) {
    e.stopPropagation();
    if (onDeleteTrigger) {
      onDeleteTrigger(task);
    }
  }

  function handleNavigate() {
    if (!isUpdating) {
      navigate(`/tasks/${task.id}`);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleNavigate();
    }
  }

  const itemClass = [
    'task-item',
    task.completed ? 'task-item--completed' : '',
    isUpdating ? 'task-item--updating' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={itemClass}>
      <div className="task-checkbox-wrapper">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={handleToggle}
          disabled={isUpdating}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'pending' : 'completed'}`}
        />
      </div>

      <div
        className="task-content"
        onClick={handleNavigate}
        onKeyDown={handleKeyDown}
        role="link"
        tabIndex={0}
        aria-label={`View details for "${task.title}"`}
      >
        <span className="task-title">{task.title}</span>
        {task.description && (
          <span className="task-description-preview">{task.description}</span>
        )}
      </div>

      <div className="task-meta-col">
        <span
          className={`status-pill ${
            task.completed ? 'status-pill--completed' : 'status-pill--pending'
          }`}
        >
          {task.completed ? '✓ Completed' : '● Pending'}
        </span>
        <button
          className="btn-edit-row"
          onClick={handleNavigate}
          disabled={isUpdating}
          type="button"
          aria-label={`Edit task "${task.title}"`}
        >
          Edit
        </button>
        <button
          className="btn-delete"
          onClick={handleDeleteClick}
          disabled={isUpdating}
          type="button"
          aria-label={`Delete task "${task.title}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;


