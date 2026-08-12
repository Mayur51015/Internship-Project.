import TaskItem from './TaskItem';
import EmptyState from './EmptyState';

function TaskList({ tasks, onUpdate, onDelete }) {
  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <section aria-label="Task list">
      <ul className="task-list" role="list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;
