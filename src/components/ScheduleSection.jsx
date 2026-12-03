import { useState } from 'react';
import { CalendarDays, Clock, Plus } from 'lucide-react';

const INITIAL_EVENTS = [
  {
    id: 'ev-1',
    title: 'Fall 2026 Late Registration Window',
    date: '2026-09-08',
    time: '09:00 AM',
    category: 'Registration',
    location: 'Registrar Office / Portal',
  },
  {
    id: 'ev-2',
    title: 'Computer Science & Data Science Orientation',
    date: '2026-09-12',
    time: '10:30 AM',
    category: 'Academic',
    location: 'Science Hall Auditorium',
  },
  {
    id: 'ev-3',
    title: 'Midterm Advising & GPA Check-in',
    date: '2026-10-20',
    time: '01:00 PM',
    category: 'Advising',
    location: 'Student Success Center',
  },
  {
    id: 'ev-4',
    title: 'Graduation Audit Submission Deadline',
    date: '2026-11-15',
    time: '05:00 PM',
    category: 'Deadline',
    location: 'Online Portal',
  },
];

/**
 * Academic calendar and schedule tab.
 */
export default function ScheduleSection() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-12-10');
  const [category, setCategory] = useState('Academic');

  const visibleEvents =
    categoryFilter === 'All'
      ? events
      : events.filter((ev) => ev.category === categoryFilter);

  const handleAddEvent = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setEvents((prev) => [
      {
        id: `ev-${Date.now()}`,
        title: trimmed,
        date,
        time: '10:00 AM',
        category,
        location: 'Main Campus',
      },
      ...prev,
    ]);
    setTitle('');
  };

  return (
    <section className="overview-container" aria-label="Academic Schedule">
      <div className="overview-split">
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Fall 2026 Academic Calendar</h2>
              <p className="card-subtitle">
                Key registration milestones and advising sessions
              </p>
            </div>
            <div className="status-pills">
              {['All', 'Registration', 'Academic', 'Advising', 'Deadline'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`status-filter-pill ${
                      categoryFilter === cat ? 'is-selected' : ''
                    }`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="leader-list">
            {visibleEvents.map((ev) => (
              <div key={ev.id} className="leader-row schedule-row">
                <div className="leader-left">
                  <span className="kpi-icon-box" aria-hidden="true">
                    <CalendarDays size={18} />
                  </span>
                  <div>
                    <div className="leader-name">{ev.title}</div>
                    <div className="leader-dept">
                      {ev.location} &bull; {ev.category}
                    </div>
                  </div>
                </div>
                <div className="schedule-time">
                  <strong>{ev.date}</strong>
                  <span>
                    <Clock size={12} /> {ev.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Add Calendar Event</h2>
              <p className="card-subtitle">
                Schedule a departmental deadline or advising session
              </p>
            </div>
          </div>

          <form onSubmit={handleAddEvent} className="student-form">
            <div className="form-field">
              <label htmlFor="eventTitle">Event Title</label>
              <input
                id="eventTitle"
                type="text"
                placeholder="e.g., Spring Course Registration Opens"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="eventDate">Date</label>
                <input
                  id="eventDate"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="eventCategory">Category</label>
                <select
                  id="eventCategory"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Academic">Academic</option>
                  <option value="Registration">Registration</option>
                  <option value="Advising">Advising</option>
                  <option value="Deadline">Deadline</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-mint-primary">
                <Plus size={16} />
                <span>Add to Calendar</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
