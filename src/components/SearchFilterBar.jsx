import { Filter, Search, X } from 'lucide-react';
import { DEPARTMENTS, STUDENT_STATUSES } from '../data/initialStudents';

/**
 * Search and multi-criteria filter bar positioned above the 2-column student card grid.
 */
export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  selectedStatus,
  onStatusChange,
  filteredCount,
  totalCount,
}) {
  const hasFilters =
    searchQuery.trim() !== '' ||
    selectedDepartment !== 'All' ||
    selectedStatus !== 'All';

  const handleClearFilters = () => {
    onSearchChange('');
    onDepartmentChange('All');
    onStatusChange('All');
  };

  return (
    <div className="glass-card search-bar-card">
      <div className="search-top-row">
        <div className="search-input-wrap">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Search students by name, ID, email, or department..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search students"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="department-select-wrap">
          <Filter size={15} className="filter-icon" aria-hidden="true" />
          <select
            className="filter-select"
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="search-bottom-row">
        <div className="status-pills" role="group" aria-label="Filter by status">
          {['All', ...STUDENT_STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              className={`status-filter-pill ${
                selectedStatus === status ? 'is-selected' : ''
              }`}
              onClick={() => onStatusChange(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="results-meta">
          <span>
            Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{' '}
            students
          </span>
          {hasFilters && (
            <button
              type="button"
              className="clear-filters-link"
              onClick={handleClearFilters}
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
