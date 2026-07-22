import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/certificate.css";
import { FaExternalLinkAlt, FaAward, FaCertificate } from "react-icons/fa";
import { getMyCertificates } from "../api/certificatesApi";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const data = await getMyCertificates();
        setCertificates(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load certificates.");
      } finally {
        setLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  return (
    <div className="page">

      <div className="page-header">
        <h1><FaCertificate /> Certificates</h1>
        <p>Your completed course certificates.</p>
      </div>

      {loading && <p>Loading certificates...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && certificates.length === 0 && (
        <div className="empty-state">
          <FaAward />
          <h3>No certificates yet</h3>
          <p>Complete a course and pass its quiz to earn your first certificate.</p>
        </div>
      )}

      {!loading && !error && certificates.length > 0 && (
        <div className="certificate-grid">

          {certificates.map((item) => (

            <div className="certificate-card" key={item._id}>

              <FaAward className="certificate-icon" />

              <h2>{item.course?.title || "Untitled course"}</h2>

              <p>Issued {formatDate(item.issuedAt)}</p>

              <div className="certificate-buttons">

                <Link
                  className="view-btn"
                  to={`/certificates/${item._id}`}
                >
                  <FaExternalLinkAlt />
                  View
                </Link>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default Certificates;
