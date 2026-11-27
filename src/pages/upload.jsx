
import React, { useState } from "react";
import "./upload.css";

function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a PDF file.");
      return;
    }

    setFile(selectedFile);
    setResult("");
    setError("");
  };

  const handleGenerate = async () => {
    if (!file) {
      setError("Please select a PDF first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
       https://quizgen-ai-backend-8sqt.onrender.com/api/study
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI generation failed");
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message || "Unable to connect to AI server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <h1>AI Study Material</h1>
        <p>Upload your study materials and prepare smarter for exams.</p>
      </div>

      <div className="upload-container">
        <div className="upload-icon">📚</div>

        <h2>Upload Your Study Material</h2>
        <p>Choose a PDF file to get started</p>

        <label className="upload-box">
          <span>📄</span>
          <h3>Choose PDF File</h3>
          <p>Click here to browse your files</p>

          <input
            type="file"
            accept=".pdf,application/pdf"
            hidden
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </label>

        {file && (
          <div className="selected-file">
            <p>Selected File: {file.name}</p>
            <p>Size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        )}

        <button
          className="generate-btn"
          onClick={handleGenerate}
          disabled={!file || loading}
        >
          {loading ? "AI is Processing..." : "Generate Study Material ✨"}
        </button>

        {error && <p className="error-message">{error}</p>}

        {result && (
          <div className="ai-result">
            <h2>AI Generated Study Material</h2>
            <pre>{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default Upload;
