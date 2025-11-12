import { useEffect, useState } from 'react'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

const Profile = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [message, setMessage] = useState(null)

  const isStudent = user.role === 'student'

  useEffect(() => {
    const loadProfile = async () => {
      if (!isStudent) {
        setIsLoading(false)
        return
      }
      try {
        const { data } = await api.get('/students/me')
        setProfile(data)
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    loadProfile()
  }, [isStudent])

  const handleChange = (event) => {
    const { name, value } = event.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage(null)
    try {
      const { data } = await api.patch('/students/me', {
        contactNumber: profile.contactNumber,
        address: profile.address,
        guardian: profile.guardian
      })
      setProfile(data)
      setMessage('Profile updated successfully.')
    } catch (err) {
      setMessage('Unable to update profile.')
    }
  }

  if (isLoading) {
    return <p>Loading profile…</p>
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <h1>Profile</h1>
        <p>Manage your personal information.</p>
      </header>

      <div className="card">
        <h2>Account details</h2>
        <dl className="profile-list">
          <div>
            <dt>Name</dt>
            <dd>{user.fullName}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{user.role}</dd>
          </div>
        </dl>
      </div>

      {isStudent && profile && (
        <form className="card" onSubmit={handleSubmit}>
          <h2>Student profile</h2>
          {message && <p className="success-message">{message}</p>}
          <div className="form-grid">
            <label>
              Enrollment ID
              <input value={profile.enrollmentId} disabled />
            </label>
            <label>
              Course
              <input value={profile.course} disabled />
            </label>
            <label>
              Academic Year
              <input value={profile.academicYear} disabled />
            </label>
            <label>
              Contact number
              <input name="contactNumber" value={profile.contactNumber ?? ''} onChange={handleChange} />
            </label>
            <label>
              Address
              <input name="address" value={profile.address ?? ''} onChange={handleChange} />
            </label>
            <label>
              Guardian name
              <input
                name="guardian.name"
                value={profile.guardian?.name ?? ''}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    guardian: { ...prev.guardian, name: event.target.value }
                  }))
                }
              />
            </label>
            <label>
              Guardian phone
              <input
                name="guardian.phone"
                value={profile.guardian?.phone ?? ''}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    guardian: { ...prev.guardian, phone: event.target.value }
                  }))
                }
              />
            </label>
          </div>

          <button type="submit" className="primary-button">
            Save changes
          </button>
        </form>
      )}
    </div>
  )
}

export default Profile

