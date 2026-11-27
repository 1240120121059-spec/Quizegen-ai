
import '../Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="dash-logo">
          ✦ QuizGen <span>AI</span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="side-menu">
          <a className="active" href="#overview">▦ Overview</a>
          <a href="#upload">▣ Upload Materials</a>
          <a href="#ask">✦ Ask AI</a>
          <a href="#questions">☷ Generate Questions</a>
          <a href="#answers">✎ Generate Answers</a>
          <a href="#notes">▤ Study Notes</a>
          <a href="#documents">▧ My Documents</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#settings">⚙ Settings</a>
          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <h4>Student</h4>
              <p>Free Account</p>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        <header className="dash-header">
          <div>
            <p className="breadcrumb">Workspace / Overview</p>
            <h2>Dashboard</h2>
          </div>

          <div className="header-right">
            <button className="notification">♧</button>
            <div className="header-avatar">S</div>
          </div>
        </header>

        {/* WELCOME */}
        <section className="welcome-banner">
          <div>
            <span>✦ YOUR AI STUDY SPACE</span>
            <h1>Welcome back, Student! 👋</h1>
            <p>
              Ready to turn your study materials into exam success?
              Let's get started.
            </p>
          </div>
          <div className="welcome-decoration">✦</div>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <span>📚</span>
            <p>Documents Uploaded</p>
            <h2>00</h2>
            <small>Your study library</small>
          </div>

          <div className="stat-card">
            <span>✦</span>
            <p>Questions Generated</p>
            <h2>00</h2>
            <small>AI generated questions</small>
          </div>

          <div className="stat-card">
            <span>✎</span>
            <p>Answers Created</p>
            <h2>00</h2>
            <small>Exam-ready answers</small>
          </div>

        </section>

        {/* QUICK ACTIONS */}
        <section className="workspace-section">

          <div className="section-title">
            <div>
              <h2>AI Study Workspace</h2>
              <p>Choose what you want to do today.</p>
            </div>
          </div>

          <div className="workspace-grid">

            <div className="workspace-card" id="upload">
              <div className="workspace-icon">📄</div>
              <h3>Upload Materials</h3>
              <p>Upload textbooks, notes and PDF files.</p>
              <button onClick={() => window.location.href = "/upload"}>
  Upload Now ↗
</button>
            </div>

            <div className="workspace-card" id="questions">
              <div className="workspace-icon">✦</div>
              <h3>Generate Questions</h3>
              <p>Create exam questions from your materials.</p>
              <button>Generate ↗</button>
            </div>

            <div className="workspace-card" id="answers">
              <div className="workspace-icon">✎</div>
              <h3>Generate Answers</h3>
              <p>Get answers in different exam mark formats.</p>
              <button>Generate ↗</button>
            </div>

            <div className="workspace-card" id="notes">
              <div className="workspace-icon">📝</div>
              <h3>Smart Study Notes</h3>
              <p>Create simple notes for quick revision.</p>
              <button>Create Notes ↗</button>
            </div>

          </div>
        </section>

        {/* RECENT DOCUMENTS */}
        <section className="recent-section" id="documents">
          <h2>Recent Study Materials</h2>
          <p>Your uploaded documents will appear here.</p>

          <div className="empty-state">
            <span>📂</span>
            <h3>No materials uploaded yet</h3>
            <p>Upload your first study document to begin.</p>
          </div>
        </section>

      </main>
    </div>
  )
}

export default Dashboard
