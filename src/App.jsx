import { useState, useRef, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import TaskDetails from './pages/TaskDetails';
import NotFound from './pages/NotFound';
import './styles/global.css';
import './styles/components.css';
import './styles/pages.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const deletedIdsRef = useRef(new Set());

  const handleDelete = useCallback((id) => {
    deletedIdsRef.current.add(id);
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              tasks={tasks}
              setTasks={setTasks}
              deletedIds={deletedIdsRef.current}
            />
          }
        />
        <Route
          path="/tasks/:id"
          element={
            <TaskDetails
              tasks={tasks}
              onDelete={handleDelete}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
