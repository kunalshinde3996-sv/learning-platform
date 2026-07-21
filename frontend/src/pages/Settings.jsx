import "../styles/setting.css";
import { FaBell, FaMoon, FaLock, FaGlobe, FaUserCog } from "react-icons/fa";

function Settings() {
  return (
    <div className="page">

      <div className="page-header">
        <h1>⚙️ Settings</h1>
        <p>Manage your account preferences.</p>
      </div>

      <div className="settings-grid">

        <div className="setting-card">
          <FaMoon className="setting-icon" />
          <h3>Dark Theme</h3>
          <label className="switch">
            <input type="checkbox" checked readOnly />
            <span className="slider"></span>
          </label>
        </div>

        <div className="setting-card">
          <FaBell className="setting-icon" />
          <h3>Notifications</h3>
          <label className="switch">
            <input type="checkbox" checked readOnly />
            <span className="slider"></span>
          </label>
        </div>

        <div className="setting-card">
          <FaGlobe className="setting-icon" />
          <h3>Language</h3>
          <select>
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        <div className="setting-card">
          <FaLock className="setting-icon" />
          <h3>Password</h3>
          <button className="save-btn">
            Change Password
          </button>
        </div>

        <div className="setting-card">
          <FaUserCog className="setting-icon" />
          <h3>Account</h3>
          <button className="save-btn">
            Update Profile
          </button>
        </div>

      </div>

    </div>
  );
}

export default Settings;