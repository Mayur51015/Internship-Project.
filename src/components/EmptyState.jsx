function EmptyState({ isFiltered = false, onReset }) {
  if (isFiltered) {
    return (
      <div className="empty-container">
        <span className="empty-icon" aria-hidden="true">🔍</span>
        <h2 className="empty-title">No matching tasks.</h2>
        <p className="empty-description">
          No tasks match your current search query or active filter.
        </p>
        {onReset && (
          <button
            type="button"
            className="btn-reset-filters"
            onClick={onReset}
          >
            Clear Search & Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="empty-container">
      <span className="empty-icon" aria-hidden="true">📋</span>
      <h2 className="empty-title">No tasks yet</h2>
      <p className="empty-description">
        Create your first task to get started.
      </p>
    </div>
  );
}

export default EmptyState;

