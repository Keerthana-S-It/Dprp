import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!form.username || !form.password) {
      alert("Enter credentials");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/login", form);

      if (res.data.ok) {
        const user = {
          user_id: res.data.user_id,
          role: res.data.role,
          username: res.data.username,
        };

        // ✅ STORE USER OBJECT (CRITICAL FIX)
        localStorage.setItem("user", JSON.stringify(user));

        // ✅ OPTIONAL (keep if other pages use them)
        localStorage.setItem("user_id", user.user_id);
        localStorage.setItem("role", user.role);
        localStorage.setItem("username", user.username);

        // ✅ UPDATE APP STATE → NAVBAR WORKS
        if (setUser) setUser(user);

        // ✅ ROUTE BY ROLE
        nav(`/${user.role}`);
      } else {
        alert(res.data.msg || "Login failed");
      }
    } catch (e) {
      console.error(e);
      alert("Network error");
    }

    setLoading(false);
  }

  // ---------- SAME DESIGN (UNCHANGED) ----------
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
      maxWidth: "420px",
      padding: "35px",
      borderRadius: "20px",
      background: "rgba(0, 0, 0, 0.60)",
      backdropFilter: "blur(12px)",
      boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "white",
      textAlign: "center",
    },
    title: {
      fontSize: "30px",
      marginBottom: "20px",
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
    button: {
      width: "100%",
      padding: "12px",
      borderRadius: "12px",
      marginTop: "10px",
      background: "linear-gradient(135deg, #6a82fb, #fc5c7d)",
      border: "none",
      fontSize: "18px",
      fontWeight: "600",
      color: "white",
      cursor: "pointer",
      transition: "0.25s",
      boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <input
          style={styles.input}
          placeholder="Username"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          style={styles.button}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </div>
    </div>
  );
}
