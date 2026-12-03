import { useEffect } from 'react';
import {
  Award,
  Calendar,
  CreditCard,
  GraduationCap,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  X,
} from 'lucide-react';
import { getInitials } from '../utils/validation';

/**
 * Modal displaying complete details for a selected student.
 */
export default function StudentDetailsModal({
  student,
  onClose,
  onEdit,
  onDeleteRequest,
}) {
  useEffect(() => {
    if (!student) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-detail-title"
      onClick={onClose}
    >
      <div
        className="glass-card modal-card details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-profile-head">
            <div className="modal-avatar" aria-hidden="true">
              {getInitials(student.fullName)}
            </div>
            <div>
              <h2 id="student-detail-title" className="modal-title">
                {student.fullName}
              </h2>
              <p className="modal-subtitle">
                {student.studentId} &bull; {student.status}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="icon-circle-btn"
            onClick={onClose}
            aria-label="Close student details"
          >
            <X size={16} />
          </button>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <CreditCard size={16} className="mint-icon" />
            <div>
              <span className="detail-label">Student ID</span>
              <span className="detail-value">{student.studentId}</span>
            </div>
          </div>

          <div className="detail-item">
            <Award size={16} className="mint-icon" />
            <div>
              <span className="detail-label">Cumulative GPA</span>
              <span className="detail-value detail-gpa">
                {Number(student.gpa).toFixed(2)} / 4.00
              </span>
            </div>
          </div>

          <div className="detail-item">
            <GraduationCap size={16} className="mint-icon" />
            <div>
              <span className="detail-label">Department &amp; Year</span>
              <span className="detail-value">
                {student.department} ({student.year})
              </span>
            </div>
          </div>

          <div className="detail-item">
            <Calendar size={16} className="mint-icon" />
            <div>
              <span className="detail-label">Enrollment Date</span>
              <span className="detail-value">{student.enrollmentDate}</span>
            </div>
          </div>

          <div className="detail-item">
            <Mail size={16} className="mint-icon" />
            <div>
              <span className="detail-label">Email Address</span>
              <span className="detail-value">{student.email}</span>
            </div>
          </div>

          <div className="detail-item">
            <Phone size={16} className="mint-icon" />
            <div>
              <span className="detail-label">Phone Number</span>
              <span className="detail-value">{student.phone}</span>
            </div>
          </div>

          <div className="detail-item detail-item-full">
            <MapPin size={16} className="mint-icon" />
            <div>
              <span className="detail-label">Address</span>
              <span className="detail-value">
                {student.address || 'No address provided'}
              </span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn-soft-pill btn-danger-soft"
            onClick={() => {
              onClose();
              onDeleteRequest(student);
            }}
          >
            <Trash2 size={15} />
            <span>Delete</span>
          </button>

          <div className="modal-footer-right">
            <button type="button" className="btn-soft-pill" onClick={onClose}>
              Close
            </button>
            <button
              type="button"
              className="btn-mint-primary"
              onClick={() => {
                onClose();
                onEdit(student);
              }}
            >
              <Pencil size={15} />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
