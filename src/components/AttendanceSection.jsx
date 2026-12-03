import { useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, UserX } from 'lucide-react';
import { getInitials } from '../utils/validation';

const ATTENDANCE_STORAGE_KEY = 'edumint_attendance_v1';

function loadAttendanceMap() {
  try {
    const raw = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Daily attendance tracker tab integrated with live student records.
 */
export default function AttendanceSection({ students }) {
  const [selectedDate, setSelectedDate] = useState(
    () => new Date().toISOString().split('T')[0],
  );
  const [attendanceByDate, setAttendanceByDate] = useState(loadAttendanceMap);

  const dayRecord = attendanceByDate[selectedDate] || {};

  const setStudentStatus = (studentId, status) => {
    setAttendanceByDate((prev) => {
      const next = {
        ...prev,
        [selectedDate]: {
          ...(prev[selectedDate] || {}),
          [studentId]: status,
        },
      };
      try {
        localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const markAllPresent = () => {
    const nextDay = {};
    for (const s of students) {
      nextDay[s.id] = 'Present';
    }
    setAttendanceByDate((prev) => {
      const next = { ...prev, [selectedDate]: nextDay };
      try {
        localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const presentCount = students.filter(
    (s) => (dayRecord[s.id] || 'Present') === 'Present',
  ).length;
  const lateCount = students.filter((s) => dayRecord[s.id] === 'Late').length;
  const absentCount = students.filter((s) => dayRecord[s.id] === 'Absent').length;

  return (
    <section className="overview-container" aria-label="Attendance Tracker">
      <div className="kpi-grid">
        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <CalendarCheck size={20} />
          </div>
          <div>
            <span className="kpi-label">Attendance Date</span>
            <input
              type="date"
              className="inline-date-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              aria-label="Select attendance date"
            />
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="kpi-label">Present</span>
            <strong className="kpi-value kpi-mint">{presentCount}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Clock size={20} />
          </div>
          <div>
            <span className="kpi-label">Late</span>
            <strong className="kpi-value">{lateCount}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <UserX size={20} />
          </div>
          <div>
            <span className="kpi-label">Absent</span>
            <strong className="kpi-value">{absentCount}</strong>
          </div>
        </div>
      </div>

      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div>
            <h2 className="card-title">Daily Attendance Roll</h2>
            <p className="card-subtitle">
              Mark Present, Late, or Absent for {selectedDate}
            </p>
          </div>
          <button
            type="button"
            className="btn-soft-pill btn-sm"
            onClick={markAllPresent}
          >
            Mark All Present
          </button>
        </div>

        {students.length === 0 ? (
          <p className="empty-inline-text">No students available to track.</p>
        ) : (
          <div className="attendance-list">
            {students.map((student) => {
              const current = dayRecord[student.id] || 'Present';
              return (
                <div key={student.id} className="attendance-row">
                  <div className="attendance-student">
                    <span className="student-emblem emblem-sm" aria-hidden="true">
                      {getInitials(student.fullName)}
                    </span>
                    <div>
                      <div className="leader-name">{student.fullName}</div>
                      <div className="leader-dept">
                        {student.studentId} &bull; {student.department}
                      </div>
                    </div>
                  </div>

                  <div className="attendance-actions" role="group" aria-label={`Attendance for ${student.fullName}`}>
                    {['Present', 'Late', 'Absent'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        className={`status-filter-pill ${
                          current === status ? 'is-selected' : ''
                        }`}
                        onClick={() => setStudentStatus(student.id, status)}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
