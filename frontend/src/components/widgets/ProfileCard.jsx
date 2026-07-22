import "../../styles/profile.css";
import { FaBookOpen, FaAward, FaChartLine } from "react-icons/fa";

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const initials = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0][0];
  return initials.toUpperCase();
}

function ProfileCard({ name, role, coursesEnrolled, certificatesEarned, avgProgress }) {
  return (
    <div className="profile-card widget-profile-card">

      <div className="profile-avatar-lg">
        {getInitials(name)}
      </div>

      <h2>{name || "Account"}</h2>

      <p>{role || "Student"}</p>

      <div className="profile-stats">

        <div>
          <FaBookOpen />
          <span>{coursesEnrolled ?? "--"} Courses</span>
        </div>

        <div>
          <FaAward />
          <span>{certificatesEarned ?? "--"} Certificates</span>
        </div>

        <div>
          <FaChartLine />
          <span>{avgProgress != null ? `${avgProgress}%` : "--"} Avg Progress</span>
        </div>

      </div>

    </div>
  );
}

export default ProfileCard;
