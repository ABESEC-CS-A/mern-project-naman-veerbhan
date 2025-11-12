import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './auth.css'

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  role: 'student',
  enrollmentId: '',
  course: '',
  academicYear: '',
  contactNumber: ''
}

const Register = () => {
  const navigate = useNavigate()
  const { register, isLoading } = useAuth()
  const [formData, setFormData] = useState(initialForm)
  const [error, setError] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    try {
      await register(formData)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message ?? 'Registration failed. Please try again.')
    }
  }

  const isStudent = formData.role === 'student'

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create account</h1>
        <p>Join FeePay to simplify your fee management journey.</p>

        {error && <div className="auth-error">{error}</div>}

        <label>
          Full name
          <input name="fullName" value={formData.fullName} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={formData.email} onChange={handleChange} required />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
          />
        </label>

        <label>
          Role
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
            <option value="accountant">Accountant</option>
          </select>
        </label>

        {isStudent && (
          <>
            <label>
              Enrollment ID
              <input
                name="enrollmentId"
                value={formData.enrollmentId}
                onChange={handleChange}
                required={isStudent}
              />
            </label>
            <label>
              Course
              <input name="course" value={formData.course} onChange={handleChange} required={isStudent} />
            </label>
            <label>
              Academic Year
              <input
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                placeholder="2024-2025"
                required={isStudent}
              />
            </label>
            <label>
              Contact Number
              <input name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
            </label>
          </>
        )}

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating account…' : 'Create account'}
        </button>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </div>
  )
}

export default Register
 