import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("Thanks! We'll be in touch soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="card">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, marginTop: 8 }}>
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Your email" value={form.email} onChange={handleChange} required />
        <textarea name="message" placeholder="How can we help?" rows="5" value={form.message} onChange={handleChange} required />
        <button type="submit">Send</button>
      </form>
      {status && <p style={{ marginTop: 8 }}>{status}</p>}
    </section>
  );
}
