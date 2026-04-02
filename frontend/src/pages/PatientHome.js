import React from "react";
import { useNavigate } from "react-router-dom";

export default function PatientHome() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Mental Health Screening Platform</h1>

        <p style={styles.text}>
          Mental health is an essential part of overall well-being.
          This platform helps individuals identify early signs of stress,
          anxiety, and emotional challenges through a structured self-assessment.
        </p>

        <p style={styles.text}>
          The assessment is confidential and helps determine whether professional
          psychological support may be beneficial. Based on your responses,
          recommendations are generated automatically.
        </p>

        <ul style={styles.list}>
          <li>✔ Simple self-assessment questionnaire</li>
          <li>✔ Automated risk evaluation</li>
          <li>✔ Psychologist referral if required</li>
          <li>✔ Data securely stored</li>
        </ul>

        <button
          style={styles.btn}
          onClick={() => navigate("/patient/assessment")}
        >
          Start Assessment
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #020617, #1e293b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },

  /* 🔥 CHANGED MIDDLE PART COLOR HERE */
  container: {
    maxWidth: "720px",
    background: "#f8fafc", // light background
    padding: "45px",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)"
  },

  heading: {
    color: "#0f172a",
    marginBottom: "15px",
    textAlign: "center"
  },

  text: {
    marginTop: "14px",
    lineHeight: "1.7",
    color: "#334155",
    fontSize: "16px"
  },

  list: {
    marginTop: "22px",
    lineHeight: "1.9",
    color: "#1e293b",
    fontSize: "15px"
  },

  btn: {
    marginTop: "30px",
    padding: "14px 26px",
    background: "#2563eb",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    color: "white",
    cursor: "pointer",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto"
  }
};
