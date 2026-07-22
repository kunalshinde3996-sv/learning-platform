import "../styles/quiz.css";
import { FaQuestionCircle, FaClock } from "react-icons/fa";

function Quiz() {
  return (
    <div className="page">

      <div className="page-header">
        <h1><FaQuestionCircle /> React Quiz</h1>
        <p>Test your knowledge and improve your skills.</p>
      </div>

      <div className="quiz-card">

        <div className="quiz-top">

          <h2>Question 1 of 10</h2>

          <div className="timer"><FaClock /> 09:45</div>

        </div>

        <h3>
          Which hook is used for managing state in React?
        </h3>

        <div className="options">

          <button>useEffect()</button>

          <button>useState()</button>

          <button>useContext()</button>

          <button>useRef()</button>

        </div>

        <div className="quiz-footer">

          <button className="prev-btn">
            Previous
          </button>

          <button className="next-btn">
            Next Question
          </button>

        </div>

      </div>

      <div className="score-card">

        <h2>Current Score</h2>

        <h1>8 / 10</h1>

      </div>

    </div>
  );
}

export default Quiz;
