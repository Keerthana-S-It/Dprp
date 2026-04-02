import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ResultPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return <h2>No result found</h2>;
  }

  const { score, recommended } = state;

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", padding: "40px" }}>
      <div style={{
        maxWidth: "600px",
        margin: "auto",
        background: "white",
        padding: "30px",
        borderRadius: "16px",
        textAlign: "center"
      }}>
        <h1>Assessment Result</h1>

        <h2 style={{ marginTop: "20px" }}>
          Score: {score}%
        </h2>

        <h3 style={{
          marginTop: "15px",
          color: recommended ? "#dc2626" : "#16a34a"
        }}>
          {recommended
            ? "High Risk – Psychologist Consultation Recommended"
            : "Low Risk – Self Care Exercises Suggested"}
        </h3>

        <p style={{ marginTop: "20px" }}>
          {recommended
            ? "Based on your responses, professional psychological support is advised."
            : "You appear to be managing well. Practicing mindfulness and relaxation exercises is recommended."}
        </p>

        <button
          onClick={() => navigate("/patient")}
          style={{
            marginTop: "25px",
            padding: "12px 25px",
            background: "#2563eb",
            border: "none",
            borderRadius: "10px",
            color: "white",
            cursor: "pointer"
          }}
        >
          Back to Home
        </button>
      </div>-
    </div>
  );
}
