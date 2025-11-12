import { useEffect, useState } from 'react'
import StatCard from '../components/StatCard.jsx'
import InvoicesTable from '../components/InvoicesTable.jsx'
import PaymentsTable from '../components/PaymentsTable.jsx'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import './dashboard.css'

const Dashboard = () => {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadSummary = async () => {
      setIsLoading(true)
      try {
        const { data } = await api.get('/dashboard/summary')
        setSummary(data)
      } catch (err) {
        setError('Unable to load dashboard summary.')
      } finally {
        setIsLoading(false)
      }
    }

    loadSummary()
  }, [])

  if (isLoading) {
    return <p>Loading dashboard…</p>
  }

  if (error) {
    return <p className="error-state">{error}</p>
  }

  if (!summary) {
    return null
  }

  const isStudent = user.role === 'student'

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Welcome back, {user.fullName}</h1>
        <p>Here&apos;s an overview of your recent activity.</p>
      </header>

      <section className="dashboard-grid">
        {isStudent ? (
          <StatCard
            title="Outstanding Balance"
            value={`₹${summary.outstandingBalance.toLocaleString()}`}
            icon="💰"
            helperText="Total amount pending across invoices"
          />
        ) : (
          <>
            <StatCard
              title="Active Students"
              value={summary.studentCount}
              icon="🎓"
              helperText="Total profiles on the platform"
            />
            <StatCard
              title="Outstanding Balance"
              value={`₹${summary.totalOutstanding.toLocaleString()}`}
              icon="💰"
              helperText="Pending fees to be collected"
            />
          </>
        )}
      </section>

      <div className="dashboard-columns">
        <div>
          <h2>Recent Invoices</h2>
          <InvoicesTable invoices={isStudent ? summary.recentInvoices : summary.unpaidInvoices} />
        </div>
        <div>
          <h2>Recent Payments</h2>
          <PaymentsTable payments={summary.recentPayments} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard

