import { useContext, useEffect, useState } from 'react'
import { StudentContext } from '../context/StudentContext.jsx'
import './AddStudentForm.css'

const initialFormState = {
  name: '',
  id: '',
  major: '',
  gpa: '',
  courses: '',
}

function AddStudentForm() {
  const [formValues, setFormValues] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const { students, setStudents } = useContext(StudentContext)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prevValues) => ({ ...prevValues, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!formValues.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    const trimmedId = formValues.id.trim()
    if (!trimmedId) {
      nextErrors.id = 'Student ID is required.'
    } else if (!/^[0-9]+$/.test(trimmedId)) {
      nextErrors.id = 'Student ID must be numeric.'
    } else if (students.some((student) => student.id === trimmedId)) {
      nextErrors.id = 'Student ID must be unique.'
    }

    if (!formValues.major.trim()) {
      nextErrors.major = 'Major is required.'
    }

    const gpaValue = Number(formValues.gpa)
    if (formValues.gpa === '') {
      nextErrors.gpa = 'GPA is required.'
    } else if (Number.isNaN(gpaValue) || gpaValue < 0 || gpaValue > 4) {
      nextErrors.gpa = 'GPA must be between 0 and 4.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    const newStudent = {
      name: formValues.name.trim(),
      id: formValues.id.trim(),
      avatar: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f464.svg',
      gpa: Number(formValues.gpa),
      major: formValues.major.trim(),
      courses: formValues.courses
        .split(',')
        .map((course) => course.trim())
        .filter(Boolean),
    }

    setStudents((prevStudents) => [...prevStudents, newStudent])
    setFormValues(initialFormState)
    setErrors({})
    setSuccessMessage('Student added successfully')
  }

  useEffect(() => {
    if (!successMessage) {
      return undefined
    }

    const timerId = setTimeout(() => {
      setSuccessMessage('')
    }, 3000)

    return () => clearTimeout(timerId)
  }, [successMessage])

  return (
    <form className="add-student-form" onSubmit={handleSubmit} noValidate>
      {successMessage ? (
        <p className="success-message" role="status">
          {successMessage}
        </p>
      ) : null}
      <div className="form-field">
        <label htmlFor="student-name">Full Name</label>
        <input
          id="student-name"
          name="name"
          type="text"
          placeholder="e.g., Aisha Rahman"
          value={formValues.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'student-name-error' : undefined}
        />
        {errors.name ? (
          <p className="field-error" id="student-name-error">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="student-id">Student ID</label>
        <input
          id="student-id"
          name="id"
          type="text"
          placeholder="e.g., 2024-0187"
          value={formValues.id}
          onChange={handleChange}
          aria-invalid={Boolean(errors.id)}
          aria-describedby={errors.id ? 'student-id-error' : undefined}
        />
        {errors.id ? (
          <p className="field-error" id="student-id-error">
            {errors.id}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="student-major">Major</label>
        <input
          id="student-major"
          name="major"
          type="text"
          placeholder="e.g., Computer Science"
          value={formValues.major}
          onChange={handleChange}
          aria-invalid={Boolean(errors.major)}
          aria-describedby={errors.major ? 'student-major-error' : undefined}
        />
        {errors.major ? (
          <p className="field-error" id="student-major-error">
            {errors.major}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="student-gpa">GPA</label>
        <input
          id="student-gpa"
          name="gpa"
          type="number"
          step="0.01"
          min="0"
          max="4"
          placeholder="e.g., 3.8"
          value={formValues.gpa}
          onChange={handleChange}
          aria-invalid={Boolean(errors.gpa)}
          aria-describedby={errors.gpa ? 'student-gpa-error' : undefined}
        />
        {errors.gpa ? (
          <p className="field-error" id="student-gpa-error">
            {errors.gpa}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="student-courses">Courses (comma-separated)</label>
        <input
          id="student-courses"
          name="courses"
          type="text"
          placeholder="e.g., Web Technology, Databases"
          value={formValues.courses}
          onChange={handleChange}
        />
      </div>

      <button className="submit-button" type="submit">
        Add Student
      </button>
    </form>
  )
}

export default AddStudentForm
