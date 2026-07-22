import { useState } from "react";
import "../styles/setting.css";
import { FaBell, FaMoon, FaLock, FaGlobe, FaUserCog, FaTimes } from "react-icons/fa";
import { changePassword, updateProfile } from "../api/authApi";
import { getStoredUser, updateStoredUser } from "../utils/auth";

function Settings() {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });
  const [passwordStatus, setPasswordStatus] = useState({ error: "", success: "" });
  const [passwordLoading, setPasswordLoading] = useState(false);

  const storedUser = getStoredUser();
  const [profileForm, setProfileForm] = useState({
    name: storedUser?.name || "",
    email: storedUser?.email || "",
  });
  const [profileStatus, setProfileStatus] = useState({ error: "", success: "" });
  const [profileLoading, setProfileLoading] = useState(false);

  const closePasswordModal = () => {
    setShowPasswordModal(false);
    setPasswordForm({ currentPassword: "", newPassword: "" });
    setPasswordStatus({ error: "", success: "" });
  };

  const closeProfileModal = () => {
    setShowProfileModal(false);
    setProfileStatus({ error: "", success: "" });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordStatus({ error: "", success: "" });
    setPasswordLoading(true);
    try {
      await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      setPasswordStatus({ error: "", success: "Password updated successfully." });
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      const message =
        err.response?.data?.errors?.[0]?.msg ||
        err.response?.data?.message ||
        "Failed to update password.";
      setPasswordStatus({ error: message, success: "" });
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileStatus({ error: "", success: "" });
    setProfileLoading(true);
    try {
      const updatedUser = await updateProfile(profileForm);
      updateStoredUser(updatedUser);
      setProfileStatus({ error: "", success: "Profile updated successfully." });
    } catch (err) {
      const message =
        err.response?.data?.errors?.[0]?.msg ||
        err.response?.data?.message ||
        "Failed to update profile.";
      setProfileStatus({ error: message, success: "" });
    } finally {
      setProfileLoading(false);
    }
  };

  return (
    <div className="page">

      <div className="page-header">
        <h1><FaUserCog /> Settings</h1>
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
          <button className="save-btn" onClick={() => setShowPasswordModal(true)}>
            Change Password
          </button>
        </div>

        <div className="setting-card">
          <FaUserCog className="setting-icon" />
          <h3>Account</h3>
          <button className="save-btn" onClick={() => setShowProfileModal(true)}>
            Update Profile
          </button>
        </div>

      </div>

      {showPasswordModal && (
        <div className="modal-overlay" onClick={closePasswordModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h3>Change Password</h3>
              <button className="modal-close" onClick={closePasswordModal}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit}>

              <div className="modal-field">
                <label htmlFor="currentPassword">Current Password</label>
                <input
                  id="currentPassword"
                  type="password"
                  required
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                  }
                />
              </div>

              <div className="modal-field">
                <label htmlFor="newPassword">New Password</label>
                <input
                  id="newPassword"
                  type="password"
                  required
                  minLength={6}
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                  }
                />
              </div>

              {passwordStatus.error && <p className="modal-error">{passwordStatus.error}</p>}
              {passwordStatus.success && <p className="modal-success">{passwordStatus.success}</p>}

              <button className="save-btn" type="submit" disabled={passwordLoading}>
                {passwordLoading ? "Saving..." : "Save Password"}
              </button>

            </form>

          </div>
        </div>
      )}

      {showProfileModal && (
        <div className="modal-overlay" onClick={closeProfileModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h3>Update Profile</h3>
              <button className="modal-close" onClick={closeProfileModal}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleProfileSubmit}>

              <div className="modal-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                />
              </div>

              <div className="modal-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                />
              </div>

              {profileStatus.error && <p className="modal-error">{profileStatus.error}</p>}
              {profileStatus.success && <p className="modal-success">{profileStatus.success}</p>}

              <button className="save-btn" type="submit" disabled={profileLoading}>
                {profileLoading ? "Saving..." : "Save Profile"}
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Settings;
