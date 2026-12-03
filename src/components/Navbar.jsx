import { GraduationCap, RefreshCw } from 'lucide-react';

const NAV_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'students', label: 'Students' },
  { id: 'register', label: 'Register' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'grades', label: 'Grades' },
  { id: 'departments', label: 'Departments' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'reports', label: 'Reports' },
];

/**
 * Top navigation bar with Overview, Students, Register, and 5 academic feature tabs.
 */
export default function Navbar({ activeTab, onTabChange, totalStudents, onResetDemo }) {
  return (
    <header className="top-navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand-button"
          onClick={() => onTabChange('overview')}
          aria-label="Go to Overview"
        >
          <span className="brand-logo" aria-hidden="true">
            <GraduationCap size={20} strokeWidth={2.2} />
          </span>
          <span className="brand-name">EduMint</span>
        </button>

        <nav className="nav-tabs" aria-label="Primary Navigation">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              <span>{tab.label}</span>
              {tab.id === 'students' && (
                <span className="nav-count-badge">{totalStudents}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <div className="user-pill" title="Academic Registrar">
            <span className="user-avatar" aria-hidden="true">
              TB
            </span>
            <span className="user-name">Trevor Brown</span>
          </div>

          <button
            type="button"
            className="icon-circle-btn"
            onClick={onResetDemo}
            title="Sync with TiDB Cloud"
            aria-label="Sync with TiDB Cloud"
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
