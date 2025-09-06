import React, { useState, useEffect } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./styles.css";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [reasons, setReasons] = useState([]);
  const [stats, setStats] = useState({ total: 0, safe: 0, phishing: 0 });

  // Fetch stats on load
  useEffect(() => {
    fetchStats();

    // Reset stats when page is closed or refreshed
    const resetStats = () => {
      navigator.sendBeacon("http://127.0.0.1:5000/reset_stats", JSON.stringify({}));
    };
    window.addEventListener("beforeunload", resetStats);

    return () => {
      window.removeEventListener("beforeunload", resetStats);
    };
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:5000/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:5000/check", { url });
      const data = response.data.results[0];
      setResult(data.prediction);
      setReasons(data.reasons || []);
      fetchStats(); // update dashboard
    } catch (error) {
      console.error(error);
      setResult("Error connecting to backend");
      setReasons([]);
    }
  };

  const getResultColor = () => {
    if (result.toLowerCase().includes("safe")) return "green";
    if (result.toLowerCase().includes("phish") || result.toLowerCase().includes("suspicious")) return "red";
    return "black";
  };

  // Data for PieChart
  const chartData = [
    { name: "Safe URLs", value: stats.safe },
    { name: "Phishing URLs", value: stats.phishing }
  ];
  const COLORS = ["#28a745", "#dc3545"]; // green, red

  return (
    <div className="container">
      <h1>Phishing URL Detector</h1>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="url-input"
        />
        <button type="submit" className="check-btn">
          Check
        </button>
      </form>

      {/* Prediction */}
      {result && <h2 style={{ color: getResultColor() }}>{result}</h2>}

      {/* Reasons */}
      {reasons.length > 0 && (
        <div className="reasons">
          <h3>Why?</h3>
          <ul>
            {reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Dashboard */}
      <div className="dashboard">
        <h3>Dashboard</h3>
        <p>Total URLs Tested: {stats.total}</p>

        <PieChart width={300} height={300}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}

export default App;
