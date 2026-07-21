import "../styles/pages.css";
import CourseCard from "../components/cards/CourseCard";

function Courses() {
  return (
    <div className="page">

      <div className="page-header">

        <h1>📚 My Courses</h1>

        <p>Continue learning and master new technologies.</p>

      </div>

      <div className="search-filter">

        <input
          type="text"
          placeholder="🔍 Search Course..."
        />

        <button>All</button>
        <button>Frontend</button>
        <button>Backend</button>
        <button>Database</button>

      </div>

      <div className="course-grid">

        <CourseCard
          title="React Development"
          instructor="John Doe"
          progress={70}
        />

        <CourseCard
          title="Node.js Backend"
          instructor="David"
          progress={55}
        />

        <CourseCard
          title="MongoDB Master"
          instructor="Alex"
          progress={92}
        />

        <CourseCard
          title="Java Programming"
          instructor="James"
          progress={60}
        />

        <CourseCard
          title="Python AI"
          instructor="Emma"
          progress={40}
        />

        <CourseCard
          title="UI UX Design"
          instructor="Sophia"
          progress={88}
        />

      </div>

    </div>
  );
}

export default Courses;