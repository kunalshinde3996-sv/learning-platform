import { useState, useEffect } from "react";
import "../styles/pages.css";
import "../styles/courseCard.css";
import { FaBook, FaUsers } from "react-icons/fa";
import { getInstructorDashboard } from "../api/dashboardApi";

function InstructorCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getInstructorDashboard();
        setCourses(data.courses);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load courses.");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="page">

      <div className="page-header">
        <h1><FaBook /> My Courses</h1>
        <p>Courses you're teaching and how students are engaging with them.</p>
      </div>

      {loading && <p>Loading courses...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && courses.length === 0 && (
        <div className="empty-state">
          <FaBook />
          <h3>No courses yet</h3>
          <p>Courses you create will show up here.</p>
        </div>
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="course-grid">

          {courses.map((c) => (
            <div className="card instructor-course-card" key={c.courseId}>

              <div className="instructor-course-header">
                <h3>{c.title}</h3>
                <span className={`status-pill ${c.isPublished ? "published" : "draft"}`}>
                  {c.isPublished ? "Published" : "Draft"}
                </span>
              </div>

              <p className="instructor-course-meta">
                <FaUsers /> {c.enrolledCount} student{c.enrolledCount === 1 ? "" : "s"} enrolled
              </p>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default InstructorCourses;
