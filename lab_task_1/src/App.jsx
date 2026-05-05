import DashboardHeader from './components/DashboardHeader.jsx'
import StudentCard from './components/StudentCard.jsx'
import students from './data/students.js'
import './App.css'

function App() {
  return (
    <div className="app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track GPA, majors, and enrolled courses at a glance."
      />

      <section className="student-grid">
        {students.map((student) => (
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
    </div>
  )
}

export default App
