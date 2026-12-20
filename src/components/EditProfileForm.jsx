import { useState } from 'react'

const fields = [
  { name: 'name', label: 'Full name', type: 'text', placeholder: 'Your name', autoComplete: 'name' },
  { name: 'age', label: 'Age', type: 'number', placeholder: '20', min: 16, max: 100 },
  { name: 'department', label: 'Department', type: 'text', placeholder: 'Your department' },
  { name: 'college', label: 'College', type: 'text', placeholder: 'Your college' },
  { name: 'year', label: 'Year of study', type: 'number', placeholder: '1', min: 1, max: 8 },
]

function EditProfileForm({ student, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: student.name,
    age: String(student.age),
    department: student.department,
    college: student.college,
    year: String(student.year),
  })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave({
      ...formData,
      name: formData.name.trim(),
      department: formData.department.trim(),
      college: formData.college.trim(),
      age: Number(formData.age),
      year: Number(formData.year),
    })
  }

  return (
    <section className="edit-card" aria-labelledby="edit-title">
      <div className="edit-card-heading">
        <span className="edit-heading-icon" aria-hidden="true">✎</span>
        <div>
          <p className="section-eyebrow">MAKE IT YOURS</p>
          <h2 id="edit-title">Edit your profile</h2>
          <p>Update your details below. You can always change them later.</p>
        </div>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          {fields.map((field) => (
            <label className="form-field" key={field.name} htmlFor={field.name}>
              <span>{field.label}</span>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                min={field.min}
                max={field.max}
                autoComplete={field.autoComplete}
                required
              />
            </label>
          ))}
        </div>
        <div className="form-actions">
          <button className="button button-secondary" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="button button-primary" type="submit">
            <span aria-hidden="true">✓</span>
            Save changes
          </button>
        </div>
      </form>
    </section>
  )
}

export default EditProfileForm
