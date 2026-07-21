import "../styles/navbar.css";
import {
  FaBell,
  FaSearch,
  FaMoon
} from "react-icons/fa";

function Navbar({ title = "Learning Dashboard", name = "Trisha", roleLabel = "Student" }) {

  const today = new Date();

  return (

    <nav className="navbar">

      <div className="navbar-left">

        <h2>{title}</h2>

        <p>
          {today.toDateString()}
        </p>

      </div>

      <div className="navbar-right">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

        <div className="icon">

          <FaMoon />

        </div>

        <div className="icon notify">

          <FaBell />

          <span>3</span>

        </div>

        <div className="profile">

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt=""
          />

          <div>

            <h4>{name}</h4>

            <p>{roleLabel}</p>

          </div>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;