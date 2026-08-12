import TaskItem from './TaskItem';
import EmptyState from './EmptyState';

function TaskList({
  tasks,
  isFiltered = false,
  onResetFilters,
  onUpdate,
  onDeleteTrigger,
}) {
  if (tasks.length === 0) {
    return <EmptyState isFiltered={isFiltered} onReset={onResetFilters} />;
  }

  return (
    <section aria-label="Task list">
      <ul className="task-list" role="list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdate={onUpdate}
            onDeleteTrigger={onDeleteTrigger}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;

