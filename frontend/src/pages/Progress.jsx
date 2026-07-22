import "../styles/pages.css";
import { FaChartLine } from "react-icons/fa";
import ProgressChart from "../components/charts/ProgressChart";
import ActivityChart from "../components/charts/ActivityChart";

function Progress() {
  return (
    <div className="page">

      <div className="page-header">
        <h1><FaChartLine /> Learning Progress</h1>
        <p>Track your performance and improve your skills.</p>
      </div>

      {/* Statistics */}
      <div className="progress-stats">

        <div className="progress-box">
          <h2>92%</h2>
          <p>Average Score</p>
        </div>

        <div className="progress-box">
          <h2>12</h2>
          <p>Courses Completed</p>
        </div>

        <div className="progress-box">
          <h2>185</h2>
          <p>Study Hours</p>
        </div>

        <div className="progress-box">
          <h2>25</h2>
          <p>Learning Streak</p>
        </div>

      </div>

      {/* Charts */}

      <div className="charts-grid">

        <ProgressChart />

        <ActivityChart />

      </div>

      {/* Skills */}

      <div className="skills-card">

        <h2>Skills Progress</h2>

        <div className="skill">

          <span>React</span>

          <div className="bar">
            <div style={{width:"90%"}}></div>
          </div>

        </div>

        <div className="skill">

          <span>Node.js</span>

          <div className="bar">
            <div style={{width:"75%"}}></div>
          </div>

        </div>

        <div className="skill">

          <span>MongoDB</span>

          <div className="bar">
            <div style={{width:"82%"}}></div>
          </div>

        </div>

        <div className="skill">

          <span>JavaScript</span>

          <div className="bar">
            <div style={{width:"95%"}}></div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Progress;