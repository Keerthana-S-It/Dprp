import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PsychologistPage() {
  const [patients, setPatients] = useState([]);
  const psychId = localStorage.getItem("user_id");

  useEffect(() => {
    loadPatients();
  }, []);

  async function loadPatients() {
    try {
      const res = await axios.get("http://localhost:5000/api/psychologist/patients");
      if (res.data.ok) {
        setPatients(res.data.patients);
      }
    } catch (error) {
      console.error("Error loading psychologist patients", error);
    }
  }

  async function acceptPatient(patientId) {
    try {
      await axios.post("http://localhost:5000/api/psychologist/accept", {
        patient_id: patientId,
        psych_id: psychId
      });

      alert("Patient Accepted!");
      loadPatients();
    } catch (error) {
      console.error("Accept error", error);
    }
  }

  // ---------- BEAUTIFUL PREMIUM UI STYLES ----------
  const styles = {
    page: {
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #0f172a, #1e293b, #0a192f)",
      padding: "40px 20px",
      display: "flex",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
    },

    container: {
      width: "100%",
      maxWidth: "900px",
      background: "white",
      borderRadius: "16px",
      padding: "35px",
      boxShadow: "0 12px 35px rgba(0,0,0,0.4)",
    },

    title: {
      fontSize: "32px",
      fontWeight: "800",
      textAlign: "center",
      color: "#1f2937",
      marginBottom: "30px",
    },

    patientCard: {
      background: "#f8fafc",
      padding: "20px",
      borderRadius: "14px",
      marginBottom: "18px",
      borderLeft: "6px solid #2563eb",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      transition: "0.25s",
    },

    cardHover: {
      transform: "scale(1.02)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
    },

    label: {
      fontSize: "18px",
      marginBottom: "6px",
      color: "#1e293b",
    },

    button: {
      marginTop: "12px",
      padding: "10px 22px",
      backgroundColor: "#16a34a",
      border: "none",
      color: "white",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
      transition: "0.3s",
    },

    noData: {
      textAlign: "center",
      color: "#cbd5e1",
      fontSize: "20px",
      marginTop: "40px",
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h2 style={styles.title}>Psychologist Dashboard</h2>

        {patients.length === 0 ? (
          <p style={styles.noData}>No referred patients yet</p>
        ) : (
          patients.map((p) => (
            <div
              key={p.user_id}
              style={styles.patientCard}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.cardHover)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, styles.patientCard)}
            >
              <div style={styles.label}>
                <b>Patient:</b> {p.username}
              </div>
              <div style={styles.label}>
                <b>Score:</b> {p.score.toFixed(2)}%
              </div>

              <button
                style={styles.button}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#15803d")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#16a34a")}
                onClick={() => acceptPatient(p.user_id)}
              >
                Accept Appointment
              </button>
            </div>
          ))
        )}

      </div>
    </div>
  );
}
