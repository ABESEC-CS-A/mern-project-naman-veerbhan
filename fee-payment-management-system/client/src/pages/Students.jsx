import { useEffect, useState } from 'react'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import '../components/table.css'

const Students = () => {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStudents = async () => {
      if (user.role === 'student') {
        setIsLoading(false)
        return
      }
      try {
        const { data } = await api.get('/students')
        setStudents(data)
      } catch (err) {
        setError('Unable to fetch students.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchStudents()
  }, [user.role])

  if (user.role === 'student') {
    return (
      <div className="page-stack">
        <p>You do not have access to view students.</p>
      </div>
    )
  }

  if (isLoading) {
    return <p>Loading students…</p>
  }

  if (error) {
    return <p className="error-state">{error}</p>
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <h1>Students</h1>
        <p>All student profiles in the system.</p>
      </header>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Enrollment ID</th>
              <th>Course</th>
              <th>Outstanding Balance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.user?.fullName}</td>
                <td>{student.user?.email}</td>
                <td>{student.enrollmentId}</td>
                <td>{student.course}</td>
                <td>₹{student.outstandingBalance?.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Students

