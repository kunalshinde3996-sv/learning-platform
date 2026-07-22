import "../styles/navbar.css";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaMoon,
  FaSun,
  FaSignOutAlt
} from "react-icons/fa";
import { logout, getStoredUser, USER_UPDATED_EVENT } from "../utils/auth";
import { getTheme, toggleTheme } from "../utils/theme";

const PLACEHOLDER_NOTIFICATIONS = [
  { id: 1, text: "Welcome to LearnHub! Start your first course today." },
  { id: 2, text: "You have no new notifications right now." },
];

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const initials = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0][0];
  return initials.toUpperCase();
}

function Navbar({ title = "Learning Dashboard", roleLabel = "Student" }) {

  const today = new Date();
  const navigate = useNavigate();

  const [user, setUser] = useState(getStoredUser());
  const name = user?.name || "Account";

  const [theme, setTheme] = useState(getTheme());
  const [showNotifications, setShowNotifications] = useState(false);
  const notifyRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifyRef.current && !notifyRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleUserUpdated = () => setUser(getStoredUser());
    window.addEventListener(USER_UPDATED_EVENT, handleUserUpdated);
    return () => window.removeEventListener(USER_UPDATED_EVENT, handleUserUpdated);
  }, []);

  const handleThemeToggle = () => {
    setTheme(toggleTheme());
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (

    <nav className="navbar">

      <div className="navbar-left">

        <h2>{title}</h2>

        <p>
          {today.toDateString()}
        </p>

      </div>

      <div className="navbar-right">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

        <div
          className="icon"
          onClick={handleThemeToggle}
          title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >

          {theme === "dark" ? <FaMoon /> : <FaSun />}

        </div>

        <div
          className="icon notify"
          ref={notifyRef}
          onClick={() => setShowNotifications((prev) => !prev)}
        >

          <FaBell />
          <span>{PLACEHOLDER_NOTIFICATIONS.length}</span>

          {showNotifications && (
            <div
              className="notification-dropdown"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="notification-dropdown-header">Notifications</div>
              <ul>
                {PLACEHOLDER_NOTIFICATIONS.map((n) => (
                  <li key={n.id}>{n.text}</li>
                ))}
              </ul>
            </div>
          )}

        </div>

        <div className="profile">

          <div className="profile-avatar">
            {getInitials(name)}
          </div>

          <div>

            <h4>{name}</h4>

            <p>{roleLabel}</p>

          </div>

        </div>

        <button
          className="icon logout-btn"
          onClick={handleLogout}
          title="Log out"
        >

          <FaSignOutAlt />

        </button>

      </div>

    </nav>

  );

}

export default Navbar;