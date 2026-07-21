import "../styles/profile.css";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaAward,
  FaFire,
} from "react-icons/fa";

function Profile() {
  return (
    <div className="page">

      <div className="profile-card">

        <img
          src="https://i.pravatar.cc/220"
          alt="Profile"
          className="profile-image"
        />

        <h1>Trisha Turkar</h1>

        <p className="role">
          Computer Science Student | Frontend Developer
        </p>

        <div className="profile-info">

          <p><FaEnvelope /> trisha@email.com</p>

          <p><FaPhone /> +91 98765 43210</p>

          <p><FaMapMarkerAlt /> Nagpur, India</p>

        </div>

        <div className="stats">

          <div>
            <h2>12</h2>
            <span>Courses</span>
          </div>

          <div>
            <h2>5</h2>
            <span>Certificates</span>
          </div>

          <div>
            <h2>92%</h2>
            <span>Average</span>
          </div>

        </div>

        <div className="badges">

          <span><FaAward /> Top Learner</span>

          <span><FaFire /> 25 Day Streak</span>

        </div>

        <div className="social-buttons">

          <button>
            <FaGithub /> GitHub
          </button>

          <button>
            <FaLinkedin /> LinkedIn
          </button>

        </div>

      </div>

    </div>
  );
}

export default Profile;