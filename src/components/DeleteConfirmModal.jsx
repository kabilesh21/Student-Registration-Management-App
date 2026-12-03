import { useEffect } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

/**
 * Confirmation modal before permanently deleting a student record.
 */
export default function DeleteConfirmModal({ student, onCancel, onConfirm }) {
  useEffect(() => {
    if (!student) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onCancel]);

  if (!student) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={onCancel}
    >
      <div
        className="glass-card modal-card confirm-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirm-head">
          <span className="confirm-icon-wrap" aria-hidden="true">
            <AlertTriangle size={22} />
          </span>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onCancel}
            aria-label="Cancel deletion"
          >
            <X size={16} />
          </button>
        </div>

        <h2 id="delete-modal-title" className="modal-title">
          Remove Student Record?
        </h2>
        <p className="confirm-message">
          Are you sure you want to delete <strong>{student.fullName}</strong> (
          <span>{student.studentId}</span>)? This action cannot be undone.
        </p>

        <div className="modal-footer">
          <button type="button" className="btn-soft-pill" onClick={onCancel}>
            Keep Student
          </button>
          <button
            type="button"
            className="btn-danger-solid"
            onClick={() => onConfirm(student.id)}
          >
            <Trash2 size={15} />
            <span>Delete Student</span>
          </button>
        </div>
      </div>
    </div>
  );
}
