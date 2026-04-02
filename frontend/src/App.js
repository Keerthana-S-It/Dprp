import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import PatientHome from "./pages/PatientHome";
import SurveyPage from "./pages/SurveyPage";
import ResultPage from "./pages/ResultPage";

import PsychologistPage from "./pages/PsychologistPage";
import ProviderPage from "./pages/ProviderPage";

export default function App() {
  const [user, setUser] = useState(null);

  // Restore login after refresh
  useEffect(() => {
    const uid = localStorage.getItem("user_id");
    const role = localStorage.getItem("role");
    const username = localStorage.getItem("username");

    if (uid && role && username) {
      setUser({ user_id: uid, role, username });
    }
  }, []);

  return (
    <BrowserRouter>
      {/* Always render Navbar */}
      <Navbar user={user} setUser={setUser} />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Patient Routes */}
        <Route path="/patient" element={<PatientHome />} />
        <Route path="/patient/assessment" element={<SurveyPage />} />
        <Route path="/result" element={<ResultPage />} />

        {/* Roles */}
        <Route path="/psychologist" element={<PsychologistPage />} />
        <Route path="/provider" element={<ProviderPage />} />
      </Routes>
    </BrowserRouter>
  );
}
