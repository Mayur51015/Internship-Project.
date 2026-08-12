import { Link } from 'react-router-dom';

function Header({ tasks, theme, onToggleTheme }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const isDark = theme === 'dark';

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <Link to="/" className="header-title" aria-label="TaskFlow Dashboard home">
            <span className="header-logo" aria-hidden="true">■</span> TaskFlow Dashboard
          </Link>
          <span className="header-subtitle">Manage your tasks efficiently</span>
        </div>
        <div className="header-controls">
          <span
            className="header-counter"
            aria-live="polite"
            aria-label={`${completed} of ${total} tasks completed`}
          >
            {completed} / {total} completed
          </span>
          <button
            type="button"
            className="btn-theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;



