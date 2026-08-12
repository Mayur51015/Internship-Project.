function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="task-stats-grid" aria-label="Task Statistics">
      <div className="stat-card">
        <span className="stat-label">TOTAL TASKS</span>
        <span className="stat-value">{total}</span>
        <span className="stat-subtext">Total tasks</span>
      </div>
      <div className="stat-card stat-card--pending">
        <span className="stat-label">PENDING</span>
        <span className="stat-value">{pending}</span>
        <span className="stat-subtext">Pending tasks</span>
      </div>
      <div className="stat-card stat-card--completed">
        <span className="stat-label">COMPLETED</span>
        <span className="stat-value">{completed}</span>
        <span className="stat-subtext">Completed tasks</span>
      </div>
      <div className="stat-card stat-card--rate">
        <span className="stat-label">COMPLETION RATE</span>
        <span className="stat-value">{rate}%</span>
        <span className="stat-subtext">Completion rate</span>
      </div>
    </section>
  );
}

export default TaskStats;

