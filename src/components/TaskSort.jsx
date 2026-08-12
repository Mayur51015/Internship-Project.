function TaskSort({ sortOption, setSortOption }) {
  return (
    <div className="task-sort-wrapper">
      <label htmlFor="task-sort-select" className="task-sort-label">
        Sort by:
      </label>
      <select
        id="task-sort-select"
        className="task-sort-select"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        aria-label="Sort tasks"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="az">A → Z</option>
        <option value="za">Z → A</option>
        <option value="completed">Completed first</option>
        <option value="pending">Pending first</option>
      </select>
    </div>
  );
}

export default TaskSort;
