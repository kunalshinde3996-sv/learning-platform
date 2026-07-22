import { useState, useEffect } from "react";
import "../styles/profile.css";
import { FaEnvelope, FaUserGraduate } from "react-icons/fa";
import { getStoredUser } from "../utils/auth";
import { getStudentDashboard } from "../api/dashboardApi";

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const initials = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0][0];
  return initials.toUpperCase();
}

function Profile() {
  const user = getStoredUser();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStudentDashboard();
        setStats(data.stats);
      } catch (error) {
        console.error("Failed to load profile stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="page">

      <div className="page-header">
        <h1><FaUserGraduate /> Profile</h1>
        <p>Your account details and learning summary.</p>
      </div>

      <div className="profile-card">

        <div className="profile-avatar-lg">
          {getInitials(user?.name)}
        </div>

        <h1>{user?.name || "Account"}</h1>

        <p className="role">
          {user?.role === "instructor" ? "Instructor" : "Student"}
        </p>

        <div className="profile-info">

          <p><FaEnvelope /> {user?.email || "--"}</p>

        </div>

        <div className="stats">

          <div>
            <h2>{loading ? "..." : stats?.coursesEnrolled ?? 0}</h2>
            <span>Courses</span>
          </div>

          <div>
            <h2>{loading ? "..." : stats?.certificatesEarned ?? 0}</h2>
            <span>Certificates</span>
          </div>

          <div>
            <h2>{loading ? "..." : `${stats?.avgProgress ?? 0}%`}</h2>
            <span>Average Progress</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;
