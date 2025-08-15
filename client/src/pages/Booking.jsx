import React, { useState } from "react";

export default function Booking() {
  const [form, setForm] = useState({ name:"", email:"", subject:"", date:"", time:"", notes:"" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("Booking received! We’ll confirm by email.");
      setForm({ name:"", email:"", subject:"", date:"", time:"", notes:"" });
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="card">
      <h2>Book a Session</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, marginTop: 8 }}>
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Your email" value={form.email} onChange={handleChange} required />
        <input name="subject" placeholder="Subject (e.g., Math, Physics)" value={form.subject} onChange={handleChange} required />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />
        <textarea name="notes" placeholder="Anything we should know?" rows="4" value={form.notes} onChange={handleChange} />
        <button type="submit">Request Booking</button>
      </form>
      {status && <p style={{ marginTop: 8 }}>{status}</p>}
    </section>
  );
}
