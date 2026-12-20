import { useState } from 'react'
import EditProfileForm from './components/EditProfileForm.jsx'
import StudentProfileCard from './components/StudentProfileCard.jsx'
import './App.css'

const initialStudent = {
  name: 'Avery Johnson',
  age: 20,
  department: 'Computer Science',
  college: 'Northstar University',
  year: 3,
}

function App() {
  const [student, setStudent] = useState(initialStudent)
  const [isEditing, setIsEditing] = useState(false)
  const [showDetails, setShowDetails] = useState(true)
  const [isSaved, setIsSaved] = useState(false)

  function handleSave(updatedStudent) {
    setStudent(updatedStudent)
    setIsEditing(false)
    setIsSaved(true)
  }

  function handleEdit() {
    setIsSaved(false)
    setIsEditing(true)
  }

  function handleCancel() {
    setIsEditing(false)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Campus profile home">
          <span className="brand-mark" aria-hidden="true">s</span>
          <span>campus<span className="brand-light">folio</span></span>
        </a>
        <div className="topbar-note">
          <span className="online-dot" aria-hidden="true" />
          Student workspace
        </div>
      </header>

      <section className="page-intro" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">YOUR SPACE, YOUR STORY</p>
          <h1 id="page-title">Student profile</h1>
          <p className="intro-copy">
            Keep your campus details up to date, all in one place.
          </p>
        </div>
        <div className="term-badge">
          <span className="term-icon" aria-hidden="true">✦</span>
          <span><strong>2025 – 2026</strong><small>Academic year</small></span>
        </div>
      </section>

      {isSaved && (
        <div className="success-message" role="status">
          <span className="success-icon" aria-hidden="true">✓</span>
          <span>Your profile was updated successfully.</span>
        </div>
      )}

      {isEditing ? (
        <EditProfileForm
          student={student}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : (
        <StudentProfileCard
          student={student}
          showDetails={showDetails}
          onToggleDetails={() => setShowDetails((visible) => !visible)}
          onEdit={handleEdit}
        />
      )}

      <footer className="page-footer">
        <span className="footer-sparkle" aria-hidden="true">✳</span>
        <p>Your profile helps your campus community get to know you.</p>
      </footer>
    </main>
  )
}

export default App
