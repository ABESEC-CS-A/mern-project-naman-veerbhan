import { Link } from 'react-router-dom'
import './home.css'

const Home = () => {
  return (
    <div className="home-page">
      <header className="hero">
        <div className="hero-content">
          <h1>Modern Fee Payment Management</h1>
          <p>
            Collect, track, and reconcile institution fees with a beautiful dashboard, automated reminders,
            and instant payment records.
          </p>
          <div className="hero-actions">
            <Link className="btn-primary" to="/register">
              Get Started
            </Link>
            <Link className="btn-ghost" to="/login">
              Sign In
            </Link>
          </div>
        </div>
        <div className="hero-illustration">
          <span>🔒 Secure Payments</span>
          <span>📈 Real-time Insights</span>
          <span>💡 Smart Reminders</span>
        </div>
      </header>
      <section className="feature-section">
        <div>
          <h2>For Institutions</h2>
          <p>Generate invoices in seconds, track outstanding balances, and gain insight into payment trends.</p>
        </div>
        <div>
          <h2>For Students & Parents</h2>
          <p>Stay on top of payment deadlines, access receipts instantly, and manage your profile effortlessly.</p>
        </div>
      </section>
    </div>
  )
}

export default Home
 