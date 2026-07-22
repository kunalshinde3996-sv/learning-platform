import "../../styles/courseCard.css";
import { FaBookOpen, FaUser } from "react-icons/fa";

function CourseCard({ title, instructor, description, progress }) {

  return (
    <div className="course-card">

      <div className="course-banner">
        <FaBookOpen />
      </div>

      <div className="course-body">

        <h3>{title}</h3>

        {instructor && (
          <p className="course-instructor">
            <FaUser /> {instructor}
          </p>
        )}

        {description && <p className="course-description">{description}</p>}

        {progress !== undefined && (
          <>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="course-footer">
              <span>{progress}% complete</span>
              <button>Continue</button>
            </div>
          </>
        )}

      </div>

    </div>
  );
}

export default CourseCard;
