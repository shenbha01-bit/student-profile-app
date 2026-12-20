import StudentDetails from './StudentDetails.jsx'

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function StudentProfileCard({ student, showDetails, onToggleDetails, onEdit }) {
  return (
    <article className="profile-card">
      <div className="profile-banner">
        <div className="banner-orbit banner-orbit-one" />
        <div className="banner-orbit banner-orbit-two" />
        <div className="banner-label">
          <span className="banner-label-dot" />
          ACTIVE STUDENT
        </div>
        <div className="avatar" aria-label={`${student.name}'s initials`}>
          {getInitials(student.name)}
        </div>
        <div className="profile-heading">
          <p className="profile-kicker">A LITTLE ABOUT ME</p>
          <h2>{student.name}</h2>
          <p className="profile-subtitle">{student.department} student</p>
        </div>
        <span className="banner-star banner-star-one" aria-hidden="true">✳</span>
        <span className="banner-star banner-star-two" aria-hidden="true">✦</span>
      </div>

      <div className="profile-content">
        <div className="card-toolbar">
          <div>
            <p className="section-eyebrow">PROFILE DETAILS</p>
            <h3>Your student information</h3>
          </div>
          <div className="toolbar-actions">
            <button className="button button-secondary" type="button" onClick={onToggleDetails}>
              <span aria-hidden="true">{showDetails ? '◉' : '◎'}</span>
              {showDetails ? 'Hide details' : 'Show details'}
            </button>
            <button className="button button-primary" type="button" onClick={onEdit}>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="m13.8 3.2 3 3m-11.9 9.9 3.5-.8L17 6.7a2.1 2.1 0 0 0-3-3l-8.6 8.6-.7 3.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Edit profile
            </button>
          </div>
        </div>

        {showDetails ? (
          <StudentDetails student={student} />
        ) : (
          <div className="details-hidden" role="status">
            <span className="hidden-icon" aria-hidden="true">◌</span>
            <div>
              <strong>Your details are tucked away.</strong>
              <p>Show your profile details whenever you are ready.</p>
            </div>
          </div>
        )}

        <div className="card-bottom">
          <span className="privacy-lock" aria-hidden="true">▣</span>
          <p>Only you can edit your profile information.</p>
          <span className="profile-complete">PROFILE <strong>● COMPLETE</strong></span>
        </div>
      </div>
    </article>
  )
}

export default StudentProfileCard
