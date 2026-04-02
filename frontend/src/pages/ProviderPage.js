import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

Chart.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function ProviderPage() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("patients");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const res = await axios.get("http://localhost:5000/api/provider/overview");
      if (res.data.ok) setData(res.data);
      else setData({
        patient_list: [],
        appointments: [],
        chart_data: { labels: ["Referred", "Not Referred"], values: [0, 0] },
        accuracy: 0
      });
    } catch (err) {
      console.error("Failed to load provider data:", err);
      setData({
        patient_list: [],
        appointments: [],
        chart_data: { labels: ["Referred", "Not Referred"], values: [0, 0] },
        accuracy: 0
      });
      alert("Failed to load provider data");
    }
  }

  if (!data) {
    return <h2 style={{ color: "white", textAlign: "center" }}>Loading...</h2>;
  }

  // ---------------- STYLES ----------------
  const pageBg = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    padding: "40px"
  };

  const container = {
    background: "white",
    borderRadius: "18px",
    padding: "30px",
    maxWidth: "1100px",
    margin: "auto"
  };

  const tabBtn = (active) => ({
    padding: "12px 22px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: active ? "#2563eb" : "#e5e7eb",
    color: active ? "white" : "#111827",
    fontWeight: "600"
  });

  const table = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  };

  const th = {
    padding: "12px",
    background: "#1e293b",
    color: "white",
    textAlign: "left"
  };

  const td = {
    padding: "12px",
    borderBottom: "1px solid #e5e7eb"
  };

  return (
    <div style={pageBg}>
      <div style={container}>

        <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
          Provider Dashboard
        </h1>

        {/* TABS */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button style={tabBtn(tab === "patients")} onClick={() => setTab("patients")}>
            Patients
          </button>
          <button style={tabBtn(tab === "appointments")} onClick={() => setTab("appointments")}>
            Appointments
          </button>
          <button style={tabBtn(tab === "analysis")} onClick={() => setTab("analysis")}>
            Risk Analysis
          </button>
        </div>

        {/* ---------------- PATIENTS ---------------- */}
        {tab === "patients" && (
          <>
            <h2 style={{ marginTop: "30px" }}>All Patients</h2>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Username</th>
                  <th style={th}>Score (%)</th>
                  <th style={th}>Risk Status</th>
                </tr>
              </thead>
              <tbody>
                {(data.patient_list || []).map((p, i) => (
                  <tr key={i}>
                    <td style={td}>{p.username}</td>
                    <td style={td}>{p.score.toFixed(2)}</td>
                    <td style={td}>{p.score >= 50 ? "High Risk" : "Low Risk"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* ---------------- APPOINTMENTS ---------------- */}
        {tab === "appointments" && (
          <>
            <h2 style={{ marginTop: "30px" }}>Psychologist Appointments</h2>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Patient</th>
                  <th style={th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {(data.appointments || []).map((a, i) => (
                  <tr key={i}>
                    <td style={td}>{a.patient_name || "Unknown"}</td>
                    <td style={td}>
                      {a.status ? a.status.charAt(0).toUpperCase() + a.status.slice(1) : "Unknown"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* ---------------- ANALYSIS ---------------- */}
        {tab === "analysis" && (
          <>
            <h2 style={{ marginTop: "30px" }}>Risk Analysis</h2>

            {/* SUMMARY CARDS */}
            <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
              <div style={{ flex: 1, background: "#f8fafc", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
                <h4>Accuracy</h4>
                <p style={{ fontSize: "26px", fontWeight: "700", color: "#16a34a" }}>
                  {data.accuracy || 0}%
                </p>
              </div>

              <div style={{ flex: 1, background: "#f8fafc", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
                <h4>Referred</h4>
                <p style={{ fontSize: "24px", fontWeight: "700", color: "#2563eb" }}>
                  {(data.chart_data?.values?.[0]) || 0}
                </p>
              </div>

              <div style={{ flex: 1, background: "#f8fafc", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
                <h4>Not Referred</h4>
                <p style={{ fontSize: "24px", fontWeight: "700", color: "#22c55e" }}>
                  {(data.chart_data?.values?.[1]) || 0}
                </p>
              </div>
            </div>

            {/* BAR CHART */}
            <div style={{ maxWidth: "500px", marginBottom: "40px" }}>
              <Bar
                data={{
                  labels: data.chart_data?.labels || ["Referred", "Not Referred"],
                  datasets: [{
                    data: data.chart_data?.values || [0, 0],
                    backgroundColor: ["#2563eb", "#22c55e"]
                  }]
                }}
                options={{ plugins: { legend: { display: false } } }}
              />
            </div>

            {/* LINE CHART */}
            <div style={{ maxWidth: "700px" }}>
              <Line
                data={{
                  labels: (data.patient_list || []).map(p => p.username),
                  datasets: [{
                    label: "Risk Score (%)",
                    data: (data.patient_list || []).map(p => p.score),
                    borderColor: "#ef4444",
                    backgroundColor: "#fee2e2",
                    tension: 0.4
                  }]
                }}
              />
            </div>
          </>
        )}

      </div>
    </div>
  );
}
