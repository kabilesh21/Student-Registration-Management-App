import { useMemo, useState } from 'react';
import { Award, Star, TrendingUp } from 'lucide-react';

/**
 * Academic performance and GPA tier breakdown tab.
 */
export default function GradesSection({ students, onSelectStudent }) {
  const [tierFilter, setTierFilter] = useState('All');

  const deansList = students.filter((s) => parseFloat(s.gpa) >= 3.75);
  const goodStanding = students.filter((s) => {
    const g = parseFloat(s.gpa);
    return g >= 3.0 && g < 3.75;
  });
  const needsSupport = students.filter((s) => parseFloat(s.gpa) < 3.0);

  const highestGpa =
    students.length > 0
      ? Math.max(...students.map((s) => parseFloat(s.gpa) || 0)).toFixed(2)
      : '0.00';

  const visibleStudents = useMemo(() => {
    const sorted = [...students].sort(
      (a, b) => parseFloat(b.gpa) - parseFloat(a.gpa),
    );
    if (tierFilter === 'Deans') return sorted.filter((s) => parseFloat(s.gpa) >= 3.75);
    if (tierFilter === 'Good') {
      return sorted.filter((s) => {
        const g = parseFloat(s.gpa);
        return g >= 3.0 && g < 3.75;
      });
    }
    if (tierFilter === 'Support') return sorted.filter((s) => parseFloat(s.gpa) < 3.0);
    return sorted;
  }, [students, tierFilter]);

  return (
    <section className="overview-container" aria-label="Grades and GPA">
      <div className="kpi-grid">
        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Award size={20} />
          </div>
          <div>
            <span className="kpi-label">Dean&apos;s List (3.75+)</span>
            <strong className="kpi-value kpi-mint">{deansList.length}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <TrendingUp size={20} />
          </div>
          <div>
            <span className="kpi-label">Good Standing (3.0–3.74)</span>
            <strong className="kpi-value">{goodStanding.length}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Star size={20} />
          </div>
          <div>
            <span className="kpi-label">Highest GPA</span>
            <strong className="kpi-value kpi-mint">{highestGpa}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Award size={20} />
          </div>
          <div>
            <span className="kpi-label">Needs Advising (&lt;3.0)</span>
            <strong className="kpi-value">{needsSupport.length}</strong>
          </div>
        </div>
      </div>

      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div>
            <h2 className="card-title">Academic Standing &amp; GPA Leaderboard</h2>
            <p className="card-subtitle">
              Click any student to inspect their full academic record
            </p>
          </div>
          <div className="status-pills">
            {[
              { id: 'All', label: 'All' },
              { id: 'Deans', label: "Dean's List" },
              { id: 'Good', label: 'Good Standing' },
              { id: 'Support', label: 'Needs Advising' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`status-filter-pill ${
                  tierFilter === item.id ? 'is-selected' : ''
                }`}
                onClick={() => setTierFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {visibleStudents.length === 0 ? (
          <p className="empty-inline-text">No students match this GPA tier.</p>
        ) : (
          <div className="leader-list">
            {visibleStudents.map((student, index) => (
              <button
                key={student.id}
                type="button"
                className="leader-row"
                onClick={() => onSelectStudent(student)}
              >
                <div className="leader-left">
                  <span className="leader-rank">#{index + 1}</span>
                  <div>
                    <div className="leader-name">{student.fullName}</div>
                    <div className="leader-dept">
                      {student.studentId} &bull; {student.department} &bull; {student.year}
                    </div>
                  </div>
                </div>
                <span className="leader-gpa">
                  {Number(student.gpa).toFixed(2)} GPA
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
