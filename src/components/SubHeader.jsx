import { Info, UserPlus, X } from 'lucide-react';

/**
 * Secondary contextual bar below the navbar, matching the screenshot's info prompt & top-right pill CTA.
 */
export default function SubHeader({ isEditing, onStartRegister, onCancelEdit }) {
  return (
    <div className="sub-header">
      <div className="sub-header-info">
        <Info size={16} className="info-icon" aria-hidden="true" />
        <span>
          {isEditing
            ? 'Editing an existing student profile. Save your changes or cancel to register a new student.'
            : 'Register new students, search the directory, inspect details, or edit and manage records.'}
        </span>
      </div>

      {isEditing ? (
        <button
          type="button"
          className="pill-cta-btn pill-cta-neutral"
          onClick={onCancelEdit}
        >
          <X size={15} />
          <span>Cancel Edit</span>
        </button>
      ) : (
        <button
          type="button"
          className="pill-cta-btn"
          onClick={onStartRegister}
        >
          <UserPlus size={15} />
          <span>Add Student</span>
        </button>
      )}
    </div>
  );
}
