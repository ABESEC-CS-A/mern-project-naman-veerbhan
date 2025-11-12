import { useEffect, useState } from 'react'
import api from '../services/api.js'
import PaymentsTable from '../components/PaymentsTable.jsx'

const Payments = () => {
  const [payments, setPayments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadPayments = async () => {
      setIsLoading(true)
      try {
        const { data } = await api.get('/payments')
        setPayments(data)
      } catch (err) {
        setError('Unable to load payments.')
      } finally {
        setIsLoading(false)
      }
    }

    loadPayments()
  }, [])

  if (isLoading) {
    return <p>Loading payments…</p>
  }

  if (error) {
    return <p className="error-state">{error}</p>
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <h1>Payments</h1>
        <p>Track payment history and receipts.</p>
      </header>
      <PaymentsTable payments={payments} />
    </div>
  )
}

export default Payments

