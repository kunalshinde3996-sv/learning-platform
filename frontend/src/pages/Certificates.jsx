import "../styles/certificate.css";
import { FaDownload, FaEye, FaAward } from "react-icons/fa";

function Certificates() {

  const certificates = [
    {
      course: "React Development",
      date: "15 July 2026",
      grade: "A+",
    },
    {
      course: "Node.js Backend",
      date: "28 June 2026",
      grade: "A",
    },
    {
      course: "MongoDB Master",
      date: "10 May 2026",
      grade: "A+",
    },
    {
      course: "Java Programming",
      date: "18 April 2026",
      grade: "B+",
    },
  ];

  return (
    <div className="page">

      <div className="page-header">
        <h1>🏆 Certificates</h1>
        <p>Your completed course certificates.</p>
      </div>

      <div className="certificate-grid">

        {certificates.map((item, index) => (

          <div className="certificate-card" key={index}>

            <FaAward className="certificate-icon" />

            <h2>{item.course}</h2>

            <p>Completed : {item.date}</p>

            <span>Grade : {item.grade}</span>

            <div className="certificate-buttons">

              <button className="view-btn">
                <FaEye />
                View
              </button>

              <button className="download-btn">
                <FaDownload />
                Download
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Certificates;