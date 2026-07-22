import { useState, useEffect } from "react";
import "../styles/pages.css";
import { FaBook, FaSearch, FaBookOpen } from "react-icons/fa";
import CourseCard from "../components/cards/CourseCard";
import { getCourses } from "../api/coursesApi";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data);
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
        <h1><FaBook /> Courses</h1>
        <p>Browse the courses available on the platform.</p>
      </div>

      <div className="search-filter">
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading courses...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && courses.length === 0 && (
        <div className="empty-state">
          <FaBookOpen />
          <h3>No courses available yet</h3>
          <p>Check back once instructors have published courses.</p>
        </div>
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="course-grid">
          {courses
            .filter((c) => c.title.toLowerCase().includes(search.toLowerCase()))
            .map((c) => (
              <CourseCard
                key={c._id}
                title={c.title}
                instructor={c.instructor?.name}
                description={c.description}
              />
            ))}
        </div>
      )}

    </div>
  );
}

export default Courses;
