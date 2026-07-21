import "../../styles/courseCard.css";
import { FaClock, FaStar } from "react-icons/fa";

import reactImg from "../../assets/images/react.png";
import nodeImg from "../../assets/images/node.png";
import mongoImg from "../../assets/images/mongodb.png";
import pythonImg from "../../assets/images/python.png";
import javaImg from "../../assets/images/java.png";
import htmlImg from "../../assets/images/htmlcss.png";

function CourseCard({ title, instructor, progress }) {

  const images = {
    "React Development": reactImg,
    "Node.js Backend": nodeImg,
    "MongoDB Master": mongoImg,
    "Python Programming": pythonImg,
    "Java Development": javaImg,
    "HTML & CSS": htmlImg,
  };

  return (
    <div className="course-card">

      <img
        src={images[title]}
        alt={title}
        className="course-image"
      />

      <div className="course-body">

        <span className="course-tag">
          ⭐ Featured
        </span>

        <h3>{title}</h3>

        <p>👨‍🏫 {instructor}</p>

        <div className="course-info">

          <span>
            <FaClock /> 12 Hours
          </span>

          <span>
            <FaStar /> 4.8
          </span>

        </div>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>

        </div>

        <div className="course-footer">

          <span>{progress}% Complete</span>

          <button>
            Continue
          </button>

        </div>

      </div>

    </div>
  );
}

export default CourseCard;