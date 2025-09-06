import React, { useState } from "react";
import axios from "axios";

function UrlInput() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:5000/check", { url });
      setResult(response.data.prediction);
    } catch (error) {
      console.error(error);
      setResult("Error connecting to backend");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Phishing URL Detector</h2>
      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />
      <button onClick={handleCheck} style={{ marginLeft: "10px", padding: "8px 15px" }}>
        Check
      </button>
      <p style={{ marginTop: "20px" }}>{result}</p>
    </div>
  );
}

export default UrlInput;