import MainLayout from '../components/layout/MainLayout';
import '../styles/page-shell.css';

export default function Calendar() {
  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Planning</p>
            <h2>Calendar</h2>
          </div>
          <button className="page-shell__primary">+ Add Event</button>
        </div>

        <div className="calendar-layout">
          <div className="calendar-card">
            <div className="calendar-head">
              <h3>July 2026</h3>
              <span>Weekly overview</span>
            </div>
            <div className="calendar-grid-placeholder">
              <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div>
              {Array.from({ length: 35 }).map((_, index) => (
                <div key={index} className="calendar-day">{index + 1}</div>
              ))}
            </div>
          </div>

          <div className="panel-card">
            <div className="section-heading">
              <h3>Upcoming Events</h3>
              <span>Next 3</span>
            </div>
            <div className="event-list">
              <div className="event-item">
                <strong>Design review</strong>
                <span>10:00 AM</span>
              </div>
              <div className="event-item">
                <strong>Focus block</strong>
                <span>1:30 PM</span>
              </div>
              <div className="event-item">
                <strong>Weekly sync</strong>
                <span>4:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
