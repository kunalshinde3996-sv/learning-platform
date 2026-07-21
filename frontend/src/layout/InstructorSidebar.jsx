import "../styles/sidebar.css";

import {
  FaTachometerAlt,
  FaBook,
  FaCog,
} from "react-icons/fa";

function InstructorSidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">

      <div className="logo">
        Learn<span>Hub</span>
      </div>

      <ul className="menu">

        <li
          className={activePage === "dashboard" ? "active" : ""}
          onClick={() => setActivePage("dashboard")}
        >
          <FaTachometerAlt />
          Dashboard
        </li>

        <li
          className={activePage === "courses" ? "active" : ""}
          onClick={() => setActivePage("courses")}
        >
          <FaBook />
          Courses
        </li>

        <li
          className={activePage === "settings" ? "active" : ""}
          onClick={() => setActivePage("settings")}
        >
          <FaCog />
          Settings
        </li>

      </ul>

    </aside>
  );
}

export default InstructorSidebar;
