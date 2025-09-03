import React from "react";
import { NavLink } from "react-router-dom";
import "./../styles/MedPredict.css";

function Sidebar() {
  return (
    <aside className="sidebar px-3 pt-4 pb-5 d-flex flex-column">
      <div className="sidebar-logo mb-4 fw-bold fs-4 text-primary">
        MedPredict
      </div>
      <nav>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            "sidebar-link py-2 px-3 mb-2 d-flex align-items-center" +
            (isActive ? " active" : "")
          }
        >
          <i className="bi bi-house-door me-2"></i> Home
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            "sidebar-link py-2 px-3 mb-2 d-flex align-items-center" +
            (isActive ? " active" : "")
          }
        >
          <i className="bi bi-gear me-2"></i> Account Settings
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
