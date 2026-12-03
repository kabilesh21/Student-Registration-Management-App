import { ArrowRight, Building2, Users } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';

/**
 * Department directory tab summarizing enrollment and average GPA per department.
 */
export default function DepartmentsSection({ students, onExploreDepartment }) {
  const deptCards = DEPARTMENTS.map((dept) => {
    const members = students.filter((s) => s.department === dept);
    const activeCount = members.filter((s) => s.status === 'Active').length;
    const avgGpa =
      members.length > 0
        ? (
            members.reduce((sum, s) => sum + (parseFloat(s.gpa) || 0), 0) /
            members.length
          ).toFixed(2)
        : '—';

    return {
      dept,
      total: members.length,
      activeCount,
      avgGpa,
    };
  });

  return (
    <section className="overview-container" aria-label="Departments Directory">
      <div className="departments-grid">
        {deptCards.map((item) => (
          <article key={item.dept} className="glass-card dept-card">
            <div className="student-card-header">
              <div className="student-name-group">
                <span className="kpi-icon-box" aria-hidden="true">
                  <Building2 size={18} />
                </span>
                <h3 className="student-name">{item.dept}</h3>
              </div>
              <span className="status-badge badge-active">
                {item.total} {item.total === 1 ? 'Student' : 'Students'}
              </span>
            </div>

            <div className="dept-metrics-row">
              <div className="dept-metric">
                <span className="meta-label">Active</span>
                <strong className="meta-value">{item.activeCount}</strong>
              </div>
              <div className="dept-metric">
                <span className="meta-label">Avg GPA</span>
                <strong className="gpa-value">{item.avgGpa}</strong>
              </div>
            </div>

            <div className="student-card-footer">
              <span className="snapshot-stat">
                <Users size={14} className="mint-icon" />
                <span>Program Directory</span>
              </span>

              <button
                type="button"
                className="btn-card-pill"
                onClick={() => onExploreDepartment(item.dept)}
              >
                <span>View Students</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
