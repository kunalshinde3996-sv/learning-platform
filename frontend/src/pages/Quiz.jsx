import { useState, useEffect } from "react";
import "../styles/quiz.css";
import {
  FaQuestionCircle,
  FaCheckCircle,
  FaTimesCircle,
  FaCertificate,
} from "react-icons/fa";
import { getQuizByCourse, submitQuiz } from "../api/quizApi";
import { getStudentDashboard } from "../api/dashboardApi";
import { generateCertificate } from "../api/certificatesApi";

function Quiz({ onViewCertificates }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [courseId, setCourseId] = useState(null);
  const [quiz, setQuiz] = useState(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const [certLoading, setCertLoading] = useState(false);
  const [certError, setCertError] = useState("");
  const [certificate, setCertificate] = useState(null);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const dashboard = await getStudentDashboard();
        const enrolledCourse = dashboard?.courses?.[0];

        if (!enrolledCourse) {
          setError("You are not enrolled in any course yet.");
          return;
        }

        setCourseId(enrolledCourse.courseId);

        const quizData = await getQuizByCourse(enrolledCourse.courseId);
        setQuiz(quizData);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("No quiz is available for your course yet.");
        } else {
          setError(err.response?.data?.message || "Failed to load quiz.");
        }
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, []);

  const handleSelectOption = (questionId, option) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handlePrev = () => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  };

  const handleNext = () => {
    setCurrentIndex((i) => Math.min(quiz.questions.length - 1, i + 1));
  };

  const allAnswered =
    quiz && quiz.questions.every((q) => selectedAnswers[q._id]);

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const answers = quiz.questions.map((q) => ({
        question: q._id,
        selectedAnswer: selectedAnswers[q._id],
      }));
      const data = await submitQuiz(quiz._id, answers);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit quiz.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGenerateCertificate = async () => {
    setCertLoading(true);
    setCertError("");
    try {
      const cert = await generateCertificate(courseId);
      setCertificate(cert);
    } catch (err) {
      setCertError(
        err.response?.data?.message || "Failed to generate certificate."
      );
    } finally {
      setCertLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>
            <FaQuestionCircle /> Quiz
          </h1>
        </div>
        <p>Loading quiz...</p>
      </div>
    );
  }

  if (error && !quiz) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>
            <FaQuestionCircle /> Quiz
          </h1>
        </div>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>
          <FaQuestionCircle /> {quiz.title}
        </h1>
        <p>Passing score: {quiz.passingScore}%</p>
      </div>

      {!result && (
        <div className="quiz-card">
          <div className="quiz-top">
            <h2>
              Question {currentIndex + 1} of {quiz.questions.length}
            </h2>
          </div>

          <h3>{quiz.questions[currentIndex].question}</h3>

          <div className="options">
            {quiz.questions[currentIndex].options.map((option) => (
              <button
                key={option}
                className={
                  selectedAnswers[quiz.questions[currentIndex]._id] === option
                    ? "selected"
                    : ""
                }
                onClick={() =>
                  handleSelectOption(quiz.questions[currentIndex]._id, option)
                }
              >
                {option}
              </button>
            ))}
          </div>

          {error && <p className="quiz-error">{error}</p>}

          <div className="quiz-footer">
            <button
              className="prev-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              Previous
            </button>

            {currentIndex < quiz.questions.length - 1 ? (
              <button className="next-btn" onClick={handleNext}>
                Next Question
              </button>
            ) : (
              <button
                className="next-btn"
                onClick={handleSubmit}
                disabled={!allAnswered || submitting}
              >
                {submitting ? "Submitting..." : "Submit Quiz"}
              </button>
            )}
          </div>
        </div>
      )}

      {result && (
        <div className="score-card">
          {result.passed ? (
            <FaCheckCircle className="result-icon passed" />
          ) : (
            <FaTimesCircle className="result-icon failed" />
          )}

          <h2>{result.passed ? "You passed!" : "You did not pass"}</h2>

          <h1>{result.score}%</h1>

          <p>
            {result.correctCount} / {result.totalQuestions} correct
            &nbsp;&middot;&nbsp; Passing score: {result.passingScore}%
          </p>

          {result.passed && !certificate && (
            <div className="cert-generate">
              <button
                className="next-btn"
                onClick={handleGenerateCertificate}
                disabled={certLoading}
              >
                <FaCertificate />{" "}
                {certLoading ? "Generating..." : "Generate Certificate"}
              </button>
              {certError && <p className="quiz-error">{certError}</p>}
            </div>
          )}

          {certificate && (
            <div className="cert-success">
              <p>Your certificate has been issued.</p>
              <button className="next-btn" onClick={onViewCertificates}>
                View Certificates
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Quiz;
