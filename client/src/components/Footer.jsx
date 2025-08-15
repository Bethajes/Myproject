import React from "react";

export default function Footer() {
  return (
    <footer>
      <div className="container" style={{ padding: "1rem 0", opacity: 0.9 }}>
        © {new Date().getFullYear()} TutorPro • All rights reserved
      </div>
    </footer>
  );
}
