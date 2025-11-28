import React, { useState } from "react";

export default function CourseRegistration({ onRegister }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("React Basics");
  const [message, setMessage] = useState("");

  const courses = [
    "React Basics",
    "Advanced React",
    "Data Structures",
    "Algorithms",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    const registration = {
      id: Date.now(),
      name: name.trim(),
      course,
    };

    onRegister(registration);
    setMessage("Registered successfully!");
    setName("");

    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="card">
      <h2>Course Registration</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>

        <div className="field">
          <label>Course</label>
          <select value={course} onChange={(e) => setCourse(e.target.value)}>
            {courses.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <button type="submit">Register</button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}
