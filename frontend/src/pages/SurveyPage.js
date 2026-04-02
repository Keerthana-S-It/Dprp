import React, { useState } from "react";
import axios from "axios";

export default function PatientSurvey() {
  const [answers, setAnswers] = useState(Array(10).fill(null));
  const [loading, setLoading] = useState(false);

  const questions = [
    "I often feel tense, restless, or unable to relax.",
    "I struggle to concentrate on tasks or make decisions.",
    "I experience frequent mood fluctuations that impact my daily life.",
    "I have difficulty falling asleep, staying asleep, or waking up refreshed.",
    "I frequently ruminate or worry about situations beyond my control.",
    "I feel a persistent sense of sadness, emptiness, or hopelessness.",
    "I become easily irritable or frustrated in situations that usually wouldn’t bother me.",
    "I feel mentally exhausted or overwhelmed even after rest.",
    "I avoid social or professional engagements due to anxiety or stress.",
    "I notice a decrease in motivation or interest in activities I usually enjoy."
  ];

  const handleSelect = (qIndex, value) => {
    const updated = [...answers];
    updated[qIndex] = value;
    setAnswers(updated);
  };

  const submitSurvey = async () => {
    if (answers.includes(null)) {
      alert("Please answer all 10 questions.");
      return;
    }

    setLoading(true);

    try {
      const user_id = localStorage.getItem("user_id");

      if (!user_id) {
        alert("User not logged in");
        setLoading(false);
        return;
      }

      const res = await axios.post("http://localhost:5000/api/submit_survey", {
        user_id: user_id,
        answers: answers
      });

      console.log("Survey API Response:", res.data);

      // ✅ Flexible backend response handling (works with any format)
      if (res.status === 200) {
        const score =
          res.data.score ??
          res.data.risk_score ??
          res.data.total_score ??
          0;

        const recommended =
          res.data.recommended ??
          res.data.send_to_psychologist ??
          (Number(score) >= 50);

        if (recommended || Number(score) >= 50) {
          alert(
            `Risk Score: ${Number(score).toFixed(2)}%\nYour case has been sent to a psychologist.`
          );
        } else {
          alert(`Risk Score: ${Number(score).toFixed(2)}%\nOpening exercise PDF...`);
          window.open(
            "http://localhost:5000/static/exercises/mental_health_exercises.pdf",
            "_blank"
          );
        }

      } else {
        alert("Survey submission failed.");
      }

    } catch (err) {
      console.error("Survey Error:", err.response?.data || err.message);
      alert("Survey submission failed.");
    }

    setLoading(false);
  };

  // ----------- UI STYLES -----------
  const styles = {
    page: {
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #0f172a, #1e293b, #0a192f)",
      padding: "40px 20px",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start"
    },
    card: {
      width: "100%",
      maxWidth: "900px",
      background: "#ffffff",
      borderRadius: "14px",
      padding: "35px",
      boxShadow: "0 10px 35px rgba(0,0,0,0.3)"
    },
    title: {
      textAlign: "center",
      fontSize: "30px",
      fontWeight: "700",
      marginBottom: "15px",
      color: "#111"
    },
    legend: {
      textAlign: "center",
      marginBottom: "30px",
      fontSize: "15px",
      color: "#333",
      lineHeight: "1.6",
      fontWeight: "500"
    },
    questionBox: {
      padding: "15px",
      borderRadius: "12px",
      background: "#fff",
      border: "1px solid #d7d7d7",
      marginBottom: "20px",
      boxShadow: "0 3px 10px rgba(0,0,0,0.07)"
    },
    text: {
      fontSize: "17px",
      color: "#000",
      marginBottom: "10px",
      fontWeight: "600"
    },
    optionsRow: {
      display: "flex",
      gap: "10px"
    },
    optionBtn: (selected) => ({
      flex: 1,
      padding: "12px 15px",
      borderRadius: "8px",
      border: selected ? "2px solid #2563eb" : "1px solid #9ca3af",
      background: selected ? "#dbeafe" : "#f1f5f9",
      color: "#111",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer"
    }),
    submitBtn: {
      marginTop: "25px",
      width: "100%",
      padding: "15px",
      background: "#2563eb",
      color: "white",
      fontSize: "18px",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "700"
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Patient Mental Health Survey</h1>

        <p style={styles.legend}>
          1 - Low &nbsp; | &nbsp;
          2 - Little higher than low &nbsp; | &nbsp;
          3 - Medium &nbsp; | &nbsp;
          4 - Some risk &nbsp; | &nbsp;
          5 - High risk
        </p>

        {questions.map((q, idx) => (
          <div key={idx} style={styles.questionBox}>
            <p style={styles.text}>{idx + 1}. {q}</p>
            <div style={styles.optionsRow}>
              {[1, 2, 3, 4, 5].map((opt) => (
                <button
                  key={opt}
                  style={styles.optionBtn(answers[idx] === opt)}
                  onClick={() => handleSelect(idx, opt)}
                  type="button"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button
          style={styles.submitBtn}
          onClick={submitSurvey}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Survey"}
        </button>
      </div>
    </div>
  );
}
