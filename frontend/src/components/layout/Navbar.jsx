import "../styles/navbar.css";
import { FaSearch, FaBell, FaMoon } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search courses..."
        />
      </div>

      <div className="navbar-right">

        <button className="icon-btn">
          <FaMoon />
        </button>

        <button className="icon-btn">
          <FaBell />
          <span className="notification-badge">3</span>
        </button>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/150?img=32"
            alt="Profile"
          />

          <div>
            <h4>Trisha</h4>
            <p>Student</p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;