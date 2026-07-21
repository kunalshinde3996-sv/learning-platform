import "../../styles/profile.css";
import { FaUserGraduate, FaAward, FaBookOpen, FaFire } from "react-icons/fa";
import { motion } from "framer-motion";

function ProfileCard() {
  return (
    <motion.div
      className="profile-card"
      whileHover={{ scale: 1.02 }}
    >
      <img
        src="https://i.pravatar.cc/200"
        alt="student"
      />

      <h2>Trisha Turkar</h2>

      <p>Computer Science Student</p>

      <div className="profile-stats">

        <div>
          <FaBookOpen />
          <span>12 Courses</span>
        </div>

        <div>
          <FaAward />
          <span>5 Certificates</span>
        </div>

        <div>
          <FaFire />
          <span>25 Day Streak</span>
        </div>

      </div>

      <button>Edit Profile</button>

    </motion.div>
  );
}

export default ProfileCard;