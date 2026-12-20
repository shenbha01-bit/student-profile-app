const detailItems = [
  { key: 'age', label: 'Age', icon: '◷', getValue: (student) => `${student.age} years old` },
  { key: 'department', label: 'Department', icon: '⌘', getValue: (student) => student.department },
  { key: 'college', label: 'College', icon: '⌂', getValue: (student) => student.college },
  { key: 'year', label: 'Year of study', icon: '▤', getValue: (student) => `Year ${student.year}` },
]

function StudentDetails({ student }) {
  return (
    <dl className="details-grid">
      {detailItems.map((item) => (
        <div className="detail-item" key={item.key}>
          <span className="detail-icon" aria-hidden="true">{item.icon}</span>
          <div>
            <dt>{item.label}</dt>
            <dd>{item.getValue(student)}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}

export default StudentDetails
