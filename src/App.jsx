
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Upload from './pages/upload.jsx'
import './App.css'

function LandingPage() {
  return (
    <div className="website">

      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">✦</span>
          QuizGen <span>AI</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <a className="login-btn" href="/dashboard">Log in</a>
          <a className="nav-start" href="/dashboard">Get Started ↗</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="announcement">
            ✨ YOUR PERSONAL AI STUDY ASSISTANT
          </div>

          <h1>
            Study Smarter.
            <br />
            Prepare <span>Better.</span>
          </h1>

          <p className="hero-description">
            Turn your study materials into exam-ready questions,
            detailed answers and smart revision notes with AI.
          </p>

          <div className="hero-buttons">
            <a href="/dashboard" className="primary-btn">
              Get Started Free ↗
            </a>
            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-note">
            ✦ Upload your materials. Let AI do the preparation.
          </div>
        </div>

        <div className="hero-visual">
          <div className="preview-card">
            <div className="preview-header">
              <div>
                <span className="preview-label">QUIZGEN AI</span>
                <h3>AI Study Assistant</h3>
              </div>
              <span className="online-dot">● Online</span>
            </div>

            <div className="upload-box">
              <div className="upload-icon">📄</div>
              <h3>Upload Study Material</h3>
              <p>PDF, DOCX, PPT or TXT</p>
            </div>

            <div className="preview-tools">
              <div className="tool-item">
                <span>✦</span>
                <div>
                  <h4>Generate Questions</h4>
                  <p>Exam-ready questions</p>
                </div>
              </div>

              <div className="tool-item">
                <span>✎</span>
                <div>
                  <h4>Generate Answers</h4>
                  <p>Detailed study answers</p>
                </div>
              </div>

              <div className="tool-item">
                <span>⌘</span>
                <div>
                  <h4>Smart Notes</h4>
                  <p>Quick revision materials</p>
                </div>
              </div>
            </div>

            <div className="preview-footer">
              <span>✦ Powered by AI</span>
              <span>Smart Learning</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Everything you need to prepare smarter.</h2>
          <p>One intelligent platform for your exam preparation.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <span>📚</span>
            <h3>Study Material Upload</h3>
            <p>Upload your books, notes and documents in one place.</p>
          </div>

          <div className="feature-card">
            <span>✦</span>
            <h3>AI Question Generator</h3>
            <p>Generate questions from your learning materials.</p>
          </div>

          <div className="feature-card">
            <span>✎</span>
            <h3>AI Answer Generator</h3>
            <p>Get exam-oriented answers based on your materials.</p>
          </div>

          <div className="feature-card">
            <span>📝</span>
            <h3>Smart Revision Notes</h3>
            <p>Convert lengthy chapters into easy revision notes.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <span>LEARN WITH INTELLIGENCE</span>
        <h2>Your materials. Your preparation. Your success.</h2>
        <p>
          QuizGen AI helps students transform their study resources
          into meaningful exam preparation content.
        </p>
      </section>

      <footer className="footer">
        <div className="logo">
          ✦ QuizGen <span>AI</span>
        </div>
        <p>Making exam preparation smarter with AI.</p>
        <p>© 2026 QuizGen AI. All rights reserved.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
