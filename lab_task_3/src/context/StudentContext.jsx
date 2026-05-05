/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'

export const StudentContext = createContext({
  students: [],
  setStudents: () => {},
  query: '',
  setQuery: () => {},
  sortOption: 'default',
  setSortOption: () => {},
  favorites: [],
  toggleFavorite: () => {},
  removeStudent: () => {},
})

function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    try {
      const storedStudents = localStorage.getItem('students')
      return storedStudents ? JSON.parse(storedStudents) : []
    } catch {
      return []
    }
  })
  const [query, setQuery] = useState('')
  const [sortOption, setSortOption] = useState('default')
  const [favorites, setFavorites] = useState([])

  const toggleFavorite = (studentId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(studentId)
        ? prevFavorites.filter((id) => id !== studentId)
        : [...prevFavorites, studentId],
    )
  }

  const removeStudent = (studentId) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== studentId),
    )
    setFavorites((prevFavorites) =>
      prevFavorites.filter((id) => id !== studentId),
    )
  }

  const value = useMemo(
    () => ({
      students,
      setStudents,
      query,
      setQuery,
      sortOption,
      setSortOption,
      favorites,
      toggleFavorite,
      removeStudent,
    }),
    [students, query, sortOption, favorites],
  )

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  )
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export default StudentProvider
