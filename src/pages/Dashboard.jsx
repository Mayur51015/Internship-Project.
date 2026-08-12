import { useState, useMemo, useCallback } from 'react';
import Header from '../components/Header';
import TaskStats from '../components/TaskStats';
import TaskForm from '../components/TaskForm';
import TaskSearch from '../components/TaskSearch';
import TaskSort from '../components/TaskSort';
import ProgressBar from '../components/ProgressBar';
import TaskList from '../components/TaskList';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

function Dashboard({
  tasks,
  isLoading,
  error,
  theme,
  onToggleTheme,
  onRetry,
  onTaskCreated,
  onUpdate,
  onDeleteTrigger,
  showToast,
}) {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('newest');

  const resetFilters = useCallback(() => {
    setFilter('all');
    setSearchQuery('');
    setSortOption('newest');
  }, []);

  const displayTasks = useMemo(() => {
    let result = [...tasks];

    // 1. Filter by completion status
    if (filter === 'active') {
      result = result.filter((t) => !t.completed);
    } else if (filter === 'completed') {
      result = result.filter((t) => t.completed);
    }

    // 2. Search by title (case-insensitive, trimmed)
    const trimmedQuery = searchQuery.trim().toLowerCase();
    if (trimmedQuery) {
      result = result.filter((t) =>
        t.title.toLowerCase().includes(trimmedQuery)
      );
    }

    // 3. Sorting (immutable logic)
    result.sort((a, b) => {
      if (sortOption === 'newest') return b.id - a.id;
      if (sortOption === 'oldest') return a.id - b.id;
      if (sortOption === 'az') return a.title.localeCompare(b.title);
      if (sortOption === 'za') return b.title.localeCompare(a.title);
      if (sortOption === 'completed')
        return (b.completed ? 1 : 0) - (a.completed ? 1 : 0);
      if (sortOption === 'pending')
        return (a.completed ? 1 : 0) - (b.completed ? 1 : 0);
      return 0;
    });

    return result;
  }, [tasks, filter, searchQuery, sortOption]);

  const isFiltered = filter !== 'all' || searchQuery.trim().length > 0;

  return (
    <>
      <Header tasks={tasks} theme={theme} onToggleTheme={onToggleTheme} />

      <main className="app-container dashboard">
        <TaskStats tasks={tasks} />

        {isLoading && <Loading message="Loading tasks..." />}

        {error && !isLoading && (
          <ErrorState
            message={error}
            detail="Please check your internet connection and try again."
            onRetry={onRetry}
          />
        )}

        {!isLoading && !error && (
          <div className="dashboard-grid">
            {/* Left Main Column */}
            <div className="dashboard-main-col">
              <TaskForm onTaskCreated={onTaskCreated} showToast={showToast} />

              <div className="dashboard-toolbar">
                <TaskSearch
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />

                <div className="filter-bar" role="tablist" aria-label="Task filters">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'all'}
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                  >
                    All ({tasks.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'active'}
                    className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                  >
                    Pending ({tasks.filter((t) => !t.completed).length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'completed'}
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                  >
                    Completed ({tasks.filter((t) => t.completed).length})
                  </button>
                </div>

                <TaskSort
                  sortOption={sortOption}
                  setSortOption={setSortOption}
                />
              </div>

              <TaskList
                tasks={displayTasks}
                isFiltered={isFiltered}
                onResetFilters={resetFilters}
                onUpdate={onUpdate}
                onDeleteTrigger={onDeleteTrigger}
              />
            </div>

            {/* Right Side Column */}
            <aside className="dashboard-side-col">
              <ProgressBar tasks={tasks} />
            </aside>
          </div>
        )}
      </main>
    </>
  );
}

export default Dashboard;



