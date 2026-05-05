import { useContext, useEffect, useState } from 'react'
import DashboardHeader from './components/DashboardHeader.jsx'
import AddStudentForm from './components/AddStudentForm.jsx'
import SearchBar from './components/SearchBar.jsx'
import SortControls from './components/SortControls.jsx'
import StudentCard from './components/StudentCard.jsx'
import { StudentContext } from './context/StudentContext.jsx'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const {
    students,
    setStudents,
    query,
    sortOption,
    favorites,
  } = useContext(StudentContext)

  useEffect(() => {
    if (students.length > 0) {
      setLoading(false)
      return undefined
    }

    const timerId = setTimeout(() => {
      import('./data/students.js')
        .then((module) => {
          setStudents(module.default)
        })
        .finally(() => {
          setLoading(false)
        })
    }, 1500)

    return () => clearTimeout(timerId)
  }, [setStudents, students.length])

  const normalizedQuery = query.trim().toLowerCase()
  const filteredStudents = students.filter((student) => {
    const nameMatch = student.name.toLowerCase().includes(normalizedQuery)
    const majorMatch = student.major.toLowerCase().includes(normalizedQuery)
    return nameMatch || majorMatch
  })

  const sortedStudents = (() => {
    if (sortOption === 'name') {
      return [...filteredStudents].sort((a, b) => a.name.localeCompare(b.name))
    }

    if (sortOption === 'gpa') {
      return [...filteredStudents].sort((a, b) => b.gpa - a.gpa)
    }

    return filteredStudents
  })()

  useEffect(() => {
    document.title = `Dashboard - ${filteredStudents.length} Students`
  }, [filteredStudents])

  return (
    <div className="app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track GPA, majors, and enrolled courses at a glance."
        favoriteCount={favorites.length}
      />

      <AddStudentForm />
      <SearchBar />
      <SortControls />

      {loading ? (
        <div className="loading-state" role="status" aria-live="polite">
          <span className="spinner" aria-hidden="true"></span>
          <span>Loading...</span>
        </div>
      ) : (
        <section className="student-grid">
          {sortedStudents.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              id={student.id}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              courses={student.courses}
            />
          ))}
        </section>
      )}
    </div>
  )
}

export default App
