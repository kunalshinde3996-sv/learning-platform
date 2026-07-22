import { useState, useEffect } from "react";
import { FaRocket } from "react-icons/fa";
import "../styles/dashboard.css";
import "../styles/cards.css";
import "../styles/courseCard.css";
import "../styles/charts.css";
import "../styles/widgets.css";
import "../styles/table.css";
import "../styles/footer.css";

import StatCard from "../components/cards/StatCard";
import CourseCard from "../components/cards/CourseCard";
import ProgressChart from "../components/charts/ProgressChart";
import ActivityChart from "../components/charts/ActivityChart";
import UpcomingTasks from "../components/widgets/UpcomingTasks";
import Notifications from "../components/widgets/Notifications";
import RecentActivity from "../components/widgets/RecentActivity";
import Achievements from "../components/widgets/Achievements";
import ProfileCard from "../components/widgets/ProfileCard";
import CourseTable from "../components/tables/CourseTable";
import Footer from "../components/common/Footer";
import { getStudentDashboard } from "../api/dashboardApi";
import { getStoredUser } from "../utils/auth";

function MainContent() {
  const [stats, setStats] = useState({
    coursesEnrolled: 0,
    avgProgress: 0,
    certificatesEarned: 0,
  });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await getStudentDashboard();
        setStats(data.stats);
        setCourses(data.courses);
      } catch (error) {
        console.error("Failed to load dashboard:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const user = getStoredUser();

  const courseRows = courses.map((c) => [c.title, c.instructor, `${c.progress}%`]);

  return (
    <main className="main-content">

      {/* Welcome Section */}
      <section className="welcome-section">
        <h1>Welcome back</h1>
        <p>Continue your learning journey and track your progress.</p>
      </section>
      <div className="hero-banner">

        <div className="hero-left">
          <h2><FaRocket /> Continue your learning journey</h2>
          <p>
            Complete today's lessons and increase your overall learning score.
          </p>
          <button className="hero-btn">
            Continue Learning
          </button>
        </div>

        <div className="hero-right">
          <div className="circle-progress">
            <h1>{loading ? "..." : `${stats.avgProgress}%`}</h1>
            <span>Overall Progress</span>
          </div>
        </div>

      </div>

      {/* Statistics */}
      <section className="stats-container">
        <StatCard
          title="Courses"
          value={loading ? "..." : stats.coursesEnrolled}
        />

        <StatCard
          title="Avg Progress"
          value={loading ? "..." : `${stats.avgProgress}%`}
        />

        <StatCard
          title="Certificates"
          value={loading ? "..." : stats.certificatesEarned}
        />
      </section>

      {/* Charts */}
      <section className="charts-grid">
        <ProgressChart />
        <ActivityChart />
      </section>

      {/* Continue Learning */}
      <section className="continue-learning">
        <h2>Continue Learning</h2>
        <div className="course-grid">
          {loading && <p>Loading courses...</p>}
          {!loading && courses.length === 0 && (
            <p>You haven't enrolled in any courses yet.</p>
          )}
          {!loading &&
            courses.map((c) => (
              <CourseCard
                key={c.enrollmentId}
                title={c.title}
                instructor={c.instructor}
                progress={c.progress}
              />
            ))}
        </div>
      </section>

      {/* Upcoming Tasks & Notifications */}
      <section className="widgets-grid">
        <UpcomingTasks />
        <Notifications />
      </section>

      {/* Recent Activity & Profile */}
      <section className="bottom-grid">
        <RecentActivity />
        <ProfileCard
          name={user?.name}
          role={user?.role === "instructor" ? "Instructor" : "Student"}
          coursesEnrolled={loading ? null : stats.coursesEnrolled}
          certificatesEarned={loading ? null : stats.certificatesEarned}
          avgProgress={loading ? null : stats.avgProgress}
        />
      </section>

      {/* Achievements */}
      <section style={{ marginTop: "24px" }}>
        <Achievements />
      </section>

      {/* Course Table */}
      <section style={{ marginTop: "24px" }}>
        {!loading && (
          <CourseTable
            headers={["Course", "Instructor", "Progress"]}
            rows={courseRows}
          />
        )}
      </section>

      <Footer />

    </main>
  );
}

export default MainContent;