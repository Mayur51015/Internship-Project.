import { useEffect, useRef } from 'react';

function ConfirmModal({
  isOpen,
  title = 'Delete Task?',
  message,
  taskTitle,
  isConfirming = false,
  onConfirm,
  onCancel,
}) {
  const cancelBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      cancelBtnRef.current?.focus();

      function handleKeyDown(e) {
        if (e.key === 'Escape' && !isConfirming) {
          onCancel();
        }
      }

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, isConfirming, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={!isConfirming ? onCancel : undefined}
      role="presentation"
    >
      <div
        className="modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-desc"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">{title}</h2>
          <button
            type="button"
            className="btn-modal-close"
            onClick={onCancel}
            disabled={isConfirming}
            aria-label="Close confirmation dialog"
          >
            ✕
          </button>
        </div>
        <div className="modal-body">
          <p id="modal-desc">
            {message || 'Are you sure you want to delete:'}
          </p>
          {taskTitle && (
            <p className="modal-task-title">"{taskTitle}"</p>
          )}
        </div>
        <div className="modal-actions">
          <button
            ref={cancelBtnRef}
            type="button"
            className="btn-modal-cancel"
            onClick={onCancel}
            disabled={isConfirming}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-modal-delete"
            onClick={onConfirm}
            disabled={isConfirming}
          >
            {isConfirming ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
