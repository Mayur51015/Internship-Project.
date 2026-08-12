import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateTask, deleteTask } from '../services/taskApi';

function TaskItem({ task, onUpdate, onDelete }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

  const isBusy = isUpdating || isDeleting;

  async function handleToggle(e) {
    e.stopPropagation();
    if (isBusy) return;

    setIsUpdating(true);
    try {
      await updateTask(task.id, { completed: !task.completed });
      onUpdate(task.id, { completed: !task.completed });
    } catch (err) {
      // Keep previous state on failure — no local state update
      alert('Failed to update task. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  }

  async function handleDelete(e) {
    e.stopPropagation();
    if (isBusy) return;

    setIsDeleting(true);
    try {
      await deleteTask(task.id);
      onDelete(task.id);
    } catch (err) {
      alert('Failed to delete task. Please try again.');
      setIsDeleting(false);
    }
  }

  function handleNavigate() {
    if (!isBusy) {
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
    isBusy ? 'task-item--updating' : '',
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
          disabled={isBusy}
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
      </div>
      <button
        className="btn-delete"
        onClick={handleDelete}
        disabled={isBusy}
        type="button"
        aria-label={`Delete "${task.title}"`}
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </button>
    </li>
  );
}

export default TaskItem;
