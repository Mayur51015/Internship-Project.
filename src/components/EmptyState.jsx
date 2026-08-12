function EmptyState() {
  return (
    <div className="empty-container">
      <span className="empty-icon" aria-hidden="true">📋</span>
      <h2 className="empty-title">No tasks found.</h2>
      <p className="empty-description">Create your first task to get started.</p>
    </div>
  );
}

export default EmptyState;
