function ProgressBar({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="progress-section" aria-label="Task completion progress">
      <div className="progress-header">
        <h2 className="progress-title">Task Progress</h2>
        <span className="progress-percentage">{percentage}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${completed} of ${total} tasks completed (${percentage}%)`}
      >
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="progress-subtext">
        {completed} of {total} tasks completed
      </p>

      <div className="progress-breakdown">
        <div className="breakdown-item">
          <span className="breakdown-label">Pending</span>
          <span className="breakdown-value breakdown-value--pending">{pending}</span>
        </div>
        <div className="breakdown-item">
          <span className="breakdown-label">Completed</span>
          <span className="breakdown-value breakdown-value--completed">{completed}</span>
        </div>
      </div>
    </section>
  );
}

export default ProgressBar;

