import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {

  const bgImage =
    "https://cdn.pixabay.com/photo/2023/07/04/07/25/self-consciousness-8105584_1280.jpg";

  const styles = {
    page: {
      width: "100%",
      minHeight: "100vh",
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "50px 20px",
      fontFamily: "Poppins, sans-serif",
      color: "white",
      backdropFilter: "blur(3px)"
    },

    container: {
      width: "95%",
      maxWidth: "780px",
      display: "flex",
      flexDirection: "column",
      gap: "32px"
    },

    glassCard: {
      padding: "38px",
      borderRadius: "20px",
      background: "rgba(0, 0, 0, 0.55)",
      backdropFilter: "blur(15px)",
      boxShadow: "0 8px 35px rgba(0,0,0,0.5)",
      textAlign: "center",
      border: "1px solid rgba(255,255,255,0.1)"
    },

    title: {
      fontSize: "34px",
      fontWeight: 700,
      marginBottom: "10px",
      letterSpacing: "1px"
    },

    subtitle: {
      fontSize: "16px",
      marginBottom: "22px",
      opacity: 0.85,
      lineHeight: "1.6"
    },

    btnPrimary: {
      background: "linear-gradient(135deg,#6a82fb,#fc5c7d)",
      padding: "12px 24px",
      borderRadius: "10px",
      textDecoration: "none",
      fontWeight: 600,
      color: "white",
      marginRight: "12px",
      transition: "0.2s"
    },

    btnOutline: {
      border: "2px solid #fff",
      padding: "10px 22px",
      borderRadius: "10px",
      textDecoration: "none",
      fontWeight: 600,
      color: "#fff",
      transition: "0.2s"
    },

    scanTitle: {
      fontSize: "26px",
      fontWeight: 600,
      marginBottom: "10px"
    },

    scanText: {
      fontSize: "15px",
      marginBottom: "20px",
      opacity: 0.85,
      lineHeight: "1.6"
    },

    scanBtn: {
      background: "#fc5c7d",
      padding: "10px 22px",
      borderRadius: "10px",
      textDecoration: "none",
      color: "#fff",
      fontWeight: 600,
      display: "inline-block",
      marginTop: "15px",
      transition: "0.2s"
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Intro Section */}
        <div style={styles.glassCard}>
          <h1 style={styles.title}>MindGauge</h1>
          <p style={styles.subtitle}>
            AI-powered mental wellness assistant.<br />
            A mental health scoring platform that tracks emotional well-being and connects users to psychologists when needed.
          </p>

          <Link to="/register" style={styles.btnPrimary}>
            Get Started
          </Link>

          <Link to="/login" style={styles.btnOutline}>
            Login
          </Link>
        </div>

        {/* Quick Scan Section */}
        <div style={styles.glassCard}>
          <h3 style={styles.scanTitle}>Quick Emotional Health Check</h3>

          <p style={styles.scanText}>
            Answer 10 simple questions and instantly receive an results.
          </p>

          <Link to="/register" style={styles.scanBtn}>
            Start Answer
          </Link>
        </div>

      </div>
    </div>
  );
}
