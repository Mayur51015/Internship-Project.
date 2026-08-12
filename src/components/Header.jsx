import { Link } from 'react-router-dom';

function Header({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-title">
          TaskFlow Dashboard
        </Link>
        <span className="header-counter" aria-live="polite" aria-label={`${completed} of ${total} tasks completed`}>
          Completed: {completed} / {total}
        </span>
      </div>
    </header>
  );
}

export default Header;
