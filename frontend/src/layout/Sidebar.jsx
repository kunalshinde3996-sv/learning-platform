import "../styles/sidebar.css";

import {
  FaTachometerAlt,
  FaBook,
  FaChartLine,
  FaQuestionCircle,
  FaCertificate,
  FaUserGraduate,
  FaCog,
} from "react-icons/fa";

function Sidebar({ activePage, setActivePage }) {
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
          className={activePage === "progress" ? "active" : ""}
          onClick={() => setActivePage("progress")}
        >
          <FaChartLine />
          Progress
        </li>

        <li
          className={activePage === "quiz" ? "active" : ""}
          onClick={() => setActivePage("quiz")}
        >
          <FaQuestionCircle />
          Quiz
        </li>

        <li
          className={activePage === "certificate" ? "active" : ""}
          onClick={() => setActivePage("certificate")}
        >
          <FaCertificate />
          Certificates
        </li>

        <li
          className={activePage === "profile" ? "active" : ""}
          onClick={() => setActivePage("profile")}
        >
          <FaUserGraduate />
          Profile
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

export default Sidebar;