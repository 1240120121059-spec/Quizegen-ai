
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdf = require("pdf-parse");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "application/pdf" ||
      file.originalname.toLowerCase().endsWith(".pdf")
    ) {
      cb(null, true);
    } else {
      cb(new Error("Please upload a PDF file."));
    }
  }
});

app.get("/", (req, res) => {
  res.send("QuizGen AI Backend is running!");
});

app.post("/api/study", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "Please select a PDF file."
      });
    }

    const pdfData = await pdf(req.file.buffer);
    const studyText = pdfData.text
      .replace(/\s+/g, " ")
      .trim();

    if (!studyText || studyText.length < 50) {
      return res.status(400).json({
        error: "No readable text found. Please try a text-based PDF."
      });
    }

    const sentences = studyText
      .split(/(?<=[.!?])\s+/)
      .map(s => s.trim())
      .filter(s => s.length > 35)
      .slice(0, 10);

    if (sentences.length === 0) {
      return res.status(400).json({
        error: "Not enough readable content in this PDF."
      });
    }

    const generatedResult = sentences.map((sentence, index) => {
      return `Question ${index + 1}: Explain this important point in your own words.\n\nAnswer: ${sentence}`;
    }).join("\n\n");

    const result = `
QUIZGEN AI - STUDY MATERIAL

PDF: ${req.file.originalname}

PRACTICE QUESTIONS AND ANSWERS

${generatedResult}

IMPORTANT POINTS FOR REVISION

${sentences.slice(0, 5).map((s, i) => `${i + 1}. ${s}`).join("\n\n")}
`;

    res.json({
      success: true,
      result: result
    });

  } catch (error) {
    console.error("PDF Processing Error:", error.message);
    res.status(500).json({
      error: "PDF processing failed: " + error.message
    });
  }
});

app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(400).json({
    error: err.message || "Something went wrong."
  });
});

app.listen(PORT, () => {
  console.log(`QuizGen AI backend running on port ${PORT}`);
});
