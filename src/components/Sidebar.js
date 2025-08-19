import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => (
  <div
    style={{
      width: 240,
      height: "100vh",
      background: "#1e1f26",
      color: "#fff",
      //   position: "fixed",
    }}
  >
    <h2 style={{ textAlign: "center", padding: 20 }}>SMS</h2>
    <nav>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {[
          "dashboard",
          "students",
          "courses",
          "teachers",
          "attendance",
          "marks",
          "announcements",
          "chat",
        ].map((page) => (
          <li key={page} style={{ padding: 10 }}>
            <Link
              to={`/${page}`}
              style={{ color: "#fff", textDecoration: "none" }}
            >
              {page.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </div>
);

export default Sidebar;
