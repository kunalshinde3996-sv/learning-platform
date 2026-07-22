import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaAward } from "react-icons/fa";
import "../styles/certificate.css";
import { getCertificateById } from "../api/certificatesApi";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function CertificateView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCertificate = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getCertificateById(id);
        setCertificate(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load certificate.");
      } finally {
        setLoading(false);
      }
    };
    fetchCertificate();
  }, [id]);

  return (
    <div className="page certificate-view-page">

      <button className="back-btn" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      {loading && <p>Loading certificate...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && certificate && (
        <div className="certificate-detail-card">
          <FaAward className="certificate-icon" />
          <h1>{certificate.courseName}</h1>
          <p>Awarded to <strong>{certificate.studentName}</strong></p>
          <p>Issued {formatDate(certificate.completionDate)}</p>
        </div>
      )}

    </div>
  );
}

export default CertificateView;
