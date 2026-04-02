import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    phone: "",
    age: "",
    dob: "",
    role: "patient"
  });
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!form.username || !form.password) {
      alert("Username & password required");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/register", form);
      if (res.data.ok) {
        alert("Registered! Please login.");
        nav("/login");
      } else {
        alert(res.data.msg || "Register failed");
      }
    } catch (e) {
      console.error(e);
      alert("Network error");
    }
    setLoading(false);
  }

  // --------------- UI STYLES (UPDATED WHITE INPUTS) ---------------
  const styles = {
    page: {
      width: "100%",
      minHeight: "100vh",
      background:
        "url(https://cdn.pixabay.com/photo/2023/07/04/07/25/self-consciousness-8105584_1280.jpg) center/cover no-repeat",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      fontFamily: "Poppins, sans-serif",
    },

    card: {
      width: "95%",
      maxWidth: "450px",
      padding: "35px",
      borderRadius: "20px",
      background: "rgba(0, 0, 0, 0.6)",
      backdropFilter: "blur(12px)",
      boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
      color: "white",
      border: "1px solid rgba(255,255,255,0.15)",
      textAlign: "center",
    },

    title: {
      fontSize: "28px",
      marginBottom: "22px",
      fontWeight: 700,
    },

    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "14px",
      borderRadius: "12px",
      border: "1px solid #ddd",
      background: "#ffffff",
      color: "#000",
      fontSize: "15px",
      outline: "none",
    },

    select: {
      width: "100%",
      padding: "12px",
      marginBottom: "16px",
      borderRadius: "12px",
      border: "1px solid #ddd",
      background: "#ffffff",
      color: "#000",
      fontSize: "15px",
      outline: "none",
    },

    button: {
      width: "100%",
      padding: "12px",
      marginTop: "5px",
      borderRadius: "12px",
      background: "linear-gradient(135deg, #6a82fb, #fc5c7d)",
      border: "none",
      fontSize: "17px",
      fontWeight: 600,
      color: "white",
      cursor: "pointer",
      transition: "0.25s",
      boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>

        <input
          style={styles.input}
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Date of Birth (YYYY-MM-DD)"
          value={form.dob}
          onChange={(e) => setForm({ ...form, dob: e.target.value })}
        />

        <select
          style={styles.select}
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="patient">Patient</option>
          <option value="psychologist">Psychologist</option>
          <option value="provider">Provider</option>
        </select>

        <button style={styles.button} onClick={handleRegister} disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </div>
    </div>
  );
}    