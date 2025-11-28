import React, { useState } from "react";

export default function EventCalendar({ onAddEvent }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();

    if (!title.trim() || !date) {
      setError("Event title and date are required.");
      return;
    }

    const event = {
      id: Date.now(),
      title: title.trim(),
      date,
      desc: desc.trim(),
    };

    onAddEvent(event);
    setTitle("");
    setDate("");
    setDesc("");
    setError("");
  };

  return (
    <div className="card">
      <h2>Event Calendar</h2>
      <form onSubmit={handleAdd}>
        <div className="field">
          <label>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event title"
          />
        </div>

        <div className="field">
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Optional"
          />
        </div>

        <button type="submit">Add Event</button>
        {error && <div className="error">{error}</div>}
      </form>
    </div>
  );
}
