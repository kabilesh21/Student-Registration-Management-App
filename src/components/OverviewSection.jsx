import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';

/**
 * Analytics and overview tab showing department breakdown, status metrics, and top GPA performers.
 */
export default function OverviewSection({ students, onSelectStudent, onGoToStudents }) {
  const total = students.length;
  const active = students.filter((s) => s.status === 'Active').length;
  const onLeave = students.filter((s) => s.status === 'On Leave').length;
  const graduated = students.filter((s) => s.status === 'Graduated').length;

  const avgGpa =
    total > 0
      ? (
          students.reduce((sum, s) => sum + (parseFloat(s.gpa) || 0), 0) / total
        ).toFixed(2)
      : '0.00';

  const departmentStats = DEPARTMENTS.map((dept) => {
    const count = students.filter((s) => s.department === dept).length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return { dept, count, pct };
  });

  const topPerformers = [...students]
    .sort((a, b) => parseFloat(b.gpa) - parseFloat(a.gpa))
    .slice(0, 4);

  return (
    <section className="overview-container" aria-label="Registry Analytics Overview">
      <div className="kpi-grid">
        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Users size={20} />
          </div>
          <div>
            <span className="kpi-label">Total Enrolled</span>
            <strong className="kpi-value">{total}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <BookOpen size={20} />
          </div>
          <div>
            <span className="kpi-label">Active Students</span>
            <strong className="kpi-value">{active}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Award size={20} />
          </div>
          <div>
            <span className="kpi-label">Average GPA</span>
            <strong className="kpi-value kpi-mint">{avgGpa}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <GraduationCap size={20} />
          </div>
          <div>
            <span className="kpi-label">Graduated / Leave</span>
            <strong className="kpi-value">
              {graduated} / {onLeave}
            </strong>
          </div>
        </div>
      </div>

      <div className="overview-split">
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Department Distribution</h2>
              <p className="card-subtitle">Share of registered students per program</p>
            </div>
            <button type="button" className="btn-soft-pill btn-sm" onClick={onGoToStudents}>
              Directory
            </button>
          </div>

          <div className="dept-bars">
            {departmentStats.map((item) => (
              <div key={item.dept} className="dept-bar-row">
                <div className="dept-bar-labels">
                  <span>{item.dept}</span>
                  <span className="dept-bar-count">
                    {item.count} ({item.pct}%)
                  </span>
                </div>
                <div className="dept-bar-track">
                  <div
                    className="dept-bar-fill"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Honor Roll Leaders</h2>
              <p className="card-subtitle">Highest cumulative GPA in registry</p>
            </div>
          </div>

          {topPerformers.length === 0 ? (
            <p className="empty-inline-text">No students registered yet.</p>
          ) : (
            <div className="leader-list">
              {topPerformers.map((student, idx) => (
                <button
                  key={student.id}
                  type="button"
                  className="leader-row"
                  onClick={() => onSelectStudent(student)}
                >
                  <div className="leader-left">
                    <span className="leader-rank">#{idx + 1}</span>
                    <div>
                      <div className="leader-name">{student.fullName}</div>
                      <div className="leader-dept">
                        {student.department} &bull; {student.year}
                      </div>
                    </div>
                  </div>
                  <span className="leader-gpa">{Number(student.gpa).toFixed(2)} GPA</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
