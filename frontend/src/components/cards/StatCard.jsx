import "../../styles/cards.css";
import { FaArrowUp } from "react-icons/fa";

function StatCard({ title, value, color }) {

  return (

    <div
      className="stat-card"
      style={{ borderTop: `5px solid ${color}` }}
    >

      <p>{title}</p>

      <h2>{value}</h2>

      <span>

        <FaArrowUp />

        +12% this week

      </span>

    </div>

  );

}

export default StatCard;