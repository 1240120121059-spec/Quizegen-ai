
import { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    setResult("");
    setError("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a PDF file only.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const handleGenerate = async () => {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://quizgen-ai-backend-8sqt.onrender.com/api/study",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate study material.");
      }

      setResult(data.result || "No study material was generated.");
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>QuizGen AI</h1>

        <p style={styles.subtitle}>
          Upload your PDF and generate AI study material
        </p>

        <div style={styles.uploadBox}>
          <h2 style={styles.heading}>Upload Your PDF</h2>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            style={styles.input}
          />

          {file && (
            <p style={styles.fileInfo}>
              Selected: {file.name} (
              {(file.size / (1024 * 1024)).toFixed(2)} MB)
            </p>
          )}

          <button
            onClick={handleGenerate}
            disabled={!file || loading}
            style={{
              ...styles.button,
              opacity: !file || loading ? 0.6 : 1,
              cursor: !file || loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Generating..." : "Generate Study Material"}
          </button>
        </div>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        {loading && (
          <p style={styles.loading}>
            Please wait... Your PDF is being processed.
          </p>
        )}

        {result && (
          <div style={styles.resultBox}>
            <h2 style={styles.heading}>AI Generated Study Material</h2>
            <pre style={styles.resultText}>{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0d0b18",
    padding: "40px 20px",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    maxWidth: "850px",
    margin: "0 auto",
    background: "#19152b",
    border: "1px solid #393052",
    borderRadius: "16px",
    padding: "30px",
  },
  title: {
    textAlign: "center",
    color: "#c4a5ff",
    fontSize: "32px",
  },
  subtitle: {
    textAlign: "center",
    color: "#c5bfd5",
    marginBottom: "30px",
  },
  uploadBox: {
    border: "1px dashed #9872e8",
    borderRadius: "12px",
    padding: "25px",
    textAlign: "center",
  },
  heading: {
    color: "#d4baff",
  },
  input: {
    display: "block",
    margin: "25px auto",
    maxWidth: "100%",
    color: "#ffffff",
  },
  fileInfo: {
    color: "#b8a5e8",
    overflowWrap: "anywhere",
  },
  button: {
    background: "linear-gradient(90deg, #7544d8, #a34be8)",
    border: "none",
    borderRadius: "8px",
    padding: "14px 25px",
    color: "white",
    fontWeight: "bold",
    fontSize: "15px",
  },
  error: {
    background: "#401c2b",
    color: "#ffaaaa",
    padding: "15px",
    borderRadius: "8px",
    marginTop: "20px",
  },
  loading: {
    color: "#d4baff",
    textAlign: "center",
    marginTop: "20px",
  },
  resultBox: {
    marginTop: "30px",
    padding: "20px",
    background: "#100e1c",
    borderRadius: "10px",
    border: "1px solid #514071",
  },
  resultText: {
    color: "#eeeeff",
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    lineHeight: "1.8",
    fontSize: "14px",
    fontFamily: "Arial, sans-serif",
  },
};

export default Upload;
