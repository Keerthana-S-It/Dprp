import React from "react";
import { Link, useNavigate, NavLink } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  function logout() {
    setUser(null);          // clear React state
    localStorage.removeItem("user_id"); // remove user data
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    navigate("/");           // redirect to home
  }

  return (
    <div style={styles.navbar}>
      <div style={styles.left}>
        <div style={styles.logo}>MG</div>
        <div>
          <div style={styles.title}>MindGauge</div>
          <div style={styles.subtitle}>Patient • Psychologist • Provider</div>
        </div>
      </div>

      <div style={styles.links}>
        {/* Role-based links */}
        {user?.role === "patient" && (
          <NavLink
            to="/patient"
            style={({ isActive }) => ({ color: isActive ? "#2563eb" : "white" })}
          >
            Patient
          </NavLink>
        )}
        {user?.role === "psychologist" && (
          <NavLink
            to="/psychologist"
            style={({ isActive }) => ({ color: isActive ? "#2563eb" : "white" })}
          >
            Psychologist
          </NavLink>
        )}
        {user?.role === "provider" && (
          <NavLink
            to="/provider"
            style={({ isActive }) => ({ color: isActive ? "#2563eb" : "white" })}
          >
            Provider
          </NavLink>
        )}

        {/* Logout */}
        {user && (
          <button onClick={logout} style={styles.logout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    height: "64px",
    background: "#054e48ff",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 24px",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  logo: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#2563eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px"
  },
  title: {
    fontWeight: 700,
    fontSize: "18px"
  },
  subtitle: {
    fontSize: "12px",
    color: "#cbd5e1"
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "16px"
  },
  logout: {
    background: "#dc2626",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer"
  }
};
