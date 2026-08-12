function TaskSearch({ searchQuery, setSearchQuery }) {
  return (
    <div className="task-search-wrapper">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        type="text"
        className="task-search-input"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search tasks by title"
      />
      {searchQuery && (
        <button
          type="button"
          className="btn-clear-search"
          onClick={() => setSearchQuery('')}
          aria-label="Clear search query"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default TaskSearch;
