import { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/cards.css";
import "../styles/table.css";
import "../styles/footer.css";

import StatCard from "../components/cards/StatCard";
import CourseTable from "../components/tables/CourseTable";
import Footer from "../components/common/Footer";
import { getInstructorDashboard } from "../api/dashboardApi";

function InstructorMainContent() {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    certificatesIssued: 0,
  });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await getInstructorDashboard();
        setStats(data.stats);
        setCourses(data.courses);
      } catch (error) {
        console.error("Failed to load instructor dashboard:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const courseRows = courses.map((c) => [
    c.title,
    c.isPublished ? "Published" : "Draft",
    c.enrolledCount,
  ]);

  return (
    <main className="main-content">

      <section className="welcome-section">
        <h1>Instructor Overview 👋</h1>
        <p>Track how your courses and students are doing.</p>
      </section>

      <section className="stats-container">
        <StatCard
          title="Courses"
          value={loading ? "..." : stats.totalCourses}
          color="#3B82F6"
        />

        <StatCard
          title="Students Enrolled"
          value={loading ? "..." : stats.totalStudents}
          color="#10B981"
        />

        <StatCard
          title="Certificates Issued"
          value={loading ? "..." : stats.certificatesIssued}
          color="#8B5CF6"
        />
      </section>

      <section style={{ marginTop: "30px" }}>
        {loading && <p>Loading courses...</p>}
        {!loading && (
          <CourseTable
            title="My Courses"
            headers={["Course", "Status", "Students Enrolled"]}
            rows={courseRows}
          />
        )}
      </section>

      <Footer />

    </main>
  );
}

export default InstructorMainContent;
