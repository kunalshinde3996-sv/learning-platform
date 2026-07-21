import "../../styles/achievement.css";
import { FaMedal, FaTrophy, FaFire } from "react-icons/fa";
import { motion } from "framer-motion";

function Achievements() {
  return (
    <motion.div
      className="achievement-card"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
    >
      <h2>🏆 Achievements</h2>

      <div className="achievement-grid">

        <div className="achievement-item">
          <FaTrophy />
          <h3>Top Learner</h3>
          <p>Completed 12 Courses</p>
        </div>

        <div className="achievement-item">
          <FaFire />
          <h3>25 Day Streak</h3>
          <p>Keep Learning Daily</p>
        </div>

        <div className="achievement-item">
          <FaMedal />
          <h3>Quiz Master</h3>
          <p>Average Score 92%</p>
        </div>

      </div>

    </motion.div>
  );
}

export default Achievements;