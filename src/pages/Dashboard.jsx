import { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { getTasks } from '../services/taskApi';

function Dashboard({ tasks, setTasks, deletedIds }) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasFetched, setHasFetched] = useState(false);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getTasks();
      // Filter out any tasks that were deleted during this session
      const filtered = data.filter((t) => !deletedIds.has(t.id));
      setTasks((prev) => {
        // Merge: keep locally-added tasks (id > 200) and server tasks
        const localTasks = prev.filter((t) => t.id > 200);
        return [...filtered, ...localTasks];
      });
      setHasFetched(true);
    } catch (err) {
      setError('Unable to load tasks.');
    } finally {
      setIsLoading(false);
    }
  }, [setTasks, deletedIds]);

  useEffect(() => {
    if (!hasFetched) {
      fetchTasks();
    }
  }, [fetchTasks, hasFetched]);

  function handleTaskCreated(newTask) {
    // Assign a unique local ID to avoid collision with server IDs
    const taskWithId = {
      ...newTask,
      id: Date.now(),
    };
    setTasks((prev) => [taskWithId, ...prev]);
  }

  function handleUpdate(id, updates) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <>
      <Header tasks={tasks} />
      <main className="app-container dashboard">
        <TaskForm onTaskCreated={handleTaskCreated} />

        {isLoading && <Loading message="Loading tasks..." />}
        {error && !isLoading && (
          <ErrorState
            message={error}
            detail="Please check your internet connection and try again."
            onRetry={fetchTasks}
          />
        )}
        {!isLoading && !error && (
          <TaskList
            tasks={tasks}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </main>
    </>
  );
}

export default Dashboard;
