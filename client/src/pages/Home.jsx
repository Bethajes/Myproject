import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="card">
      <h1>Personalized tutoring that fits your goals</h1>
      <p>Math • Physics • Programming • Languages</p>
      <Link to="/booking"><button>Book a Session</button></Link>
    </section>
  );
}
