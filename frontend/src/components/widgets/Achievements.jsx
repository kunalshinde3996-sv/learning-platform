import "../../styles/achievement.css";
import { FaMedal, FaTrophy, FaFire } from "react-icons/fa";

function Achievements() {
  return (
    <div className="achievement-card">
      <h2><FaTrophy /> Achievements</h2>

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

    </div>
  );
}

export default Achievements;