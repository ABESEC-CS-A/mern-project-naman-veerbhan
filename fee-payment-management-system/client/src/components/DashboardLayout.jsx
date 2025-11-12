import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './dashboardLayout.css'

const navLinks = [
  { to: '/dashboard', label: 'Overview', icon: '📊' },
  { to: '/invoices', label: 'Invoices', icon: '🧾' },
  { to: '/payments', label: 'Payments', icon: '💳' },
  { to: '/profile', label: 'Profile', icon: '👤' },
  { to: '/settings', label: 'Settings', icon: '⚙️' }
]

const adminLinks = [
  { to: '/students', label: 'Students', icon: '🎓' },
  { to: '/invoices/create', label: 'Create Invoice', icon: '➕' }
]

const DashboardLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const links = user?.role === 'student' ? navLinks : [...navLinks.slice(0, 3), ...adminLinks, ...navLinks.slice(3)]

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h1>FeePay</h1>
          <p className="sidebar-role">{user?.role?.toUpperCase()}</p>
        </div>
        <nav>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
            >
              <span className="sidebar-icon">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          className="logout-button"
          onClick={() => {
            logout()
            navigate('/login')
          }}
        >
          Logout
        </button>
      </aside>
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout

