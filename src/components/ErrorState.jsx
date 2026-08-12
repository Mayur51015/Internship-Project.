function ErrorState({ message = 'Something went wrong.', detail, onRetry }) {
  return (
    <div className="error-container" role="alert">
      <span className="error-icon" aria-hidden="true">⚠️</span>
      <p className="error-message">{message}</p>
      {detail && <p className="error-detail">{detail}</p>}
      {onRetry && (
        <button className="btn-retry" onClick={onRetry} type="button">
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorState;
