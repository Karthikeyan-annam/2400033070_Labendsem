import React, { useState } from "react";
import CourseRegistration from "./components/CourseRegistration";
import EventCalendar from "./components/EventCalendar";
import "./styles.css";

export default function App() {
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);

  const handleRegister = (reg) => {
    setRegistrations((prev) => [reg, ...prev]);
  };

  const handleAddEvent = (ev) => {
    setEvents((prev) => [ev, ...prev]);
  };

  return (
    <div className="app">
      <header>
        <h1>Campus Portal</h1>
        <p>Course Registration + Event Calendar</p>
      </header>

      <div className="grid">
        <section>
          <CourseRegistration onRegister={handleRegister} />
          <div className="card">
            <h3>Registrations</h3>
            {registrations.length === 0 ? (
              <p>No registrations yet.</p>
            ) : (
              <ul>
                {registrations.map((r) => (
                  <li key={r.id}>
                    {r.name} — <strong>{r.course}</strong>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section>
          <EventCalendar onAddEvent={handleAddEvent} />
          <div className="card">
            <h3>Upcoming Events</h3>
            {events.length === 0 ? (
              <p>No events yet.</p>
            ) : (
              <ul>
                {events
                  .sort((a, b) => new Date(a.date) - new Date(b.date))
                  .map((ev) => (
                    <li key={ev.id}>
                      <strong>{ev.title}</strong> — {ev.date}
                      {ev.desc && <div className="muted">{ev.desc}</div>}
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
