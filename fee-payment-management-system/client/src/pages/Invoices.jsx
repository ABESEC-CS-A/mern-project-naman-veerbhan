import { useEffect, useState } from 'react'
import api from '../services/api.js'
import InvoicesTable from '../components/InvoicesTable.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const Invoices = () => {
  const [invoices, setInvoices] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [paymentMessage, setPaymentMessage] = useState(null)
  const { user } = useAuth()
  const isStudent = user.role === 'student'

  useEffect(() => {
    const loadInvoices = async () => {
      setIsLoading(true)
      try {
        const { data } = await api.get('/invoices')
        setInvoices(data)
      } catch (err) {
        setError('Unable to load invoices.')
      } finally {
        setIsLoading(false)
      }
    }

    loadInvoices()
  }, [])

  if (isLoading) {
    return <p>Loading invoices…</p>
  }

  if (error) {
    return <p className="error-state">{error}</p>
  }

  const handlePayInvoice = async (invoice) => {
    setPaymentMessage(null)
    try {
      const balance = Math.max(0, invoice.amountDue - invoice.amountPaid)
      await api.post('/payments', {
        invoiceId: invoice._id,
        amount: balance,
        method: 'online'
      })
      setPaymentMessage({ type: 'success', text: `Payment recorded for invoice ${invoice.invoiceNumber}.` })
      const { data } = await api.get('/invoices')
      setInvoices(data)
    } catch (err) {
      setPaymentMessage({
        type: 'error',
        text: err.response?.data?.message ?? 'Unable to record payment.'
      })
    }
  }

  const outstanding = invoices.filter((invoice) => invoice.status !== 'paid')

  return (
    <div className="page-stack">
      <header className="page-header">
        <h1>Invoices</h1>
        <p>Review all invoices and their payment status.</p>
      </header>
      {paymentMessage && (
        <p className={paymentMessage.type === 'error' ? 'error-state' : 'success-message'}>
          {paymentMessage.text}
        </p>
      )}
      <InvoicesTable invoices={invoices} />

      {isStudent && outstanding.length > 0 && (
        <section className="card">
          <h2>Outstanding invoices</h2>
          <div className="page-stack">
            {outstanding.map((invoice) => {
              const balance = Math.max(0, invoice.amountDue - invoice.amountPaid)
              return (
                <div key={invoice._id} className="setting-row">
                  <div>
                    <h3>{invoice.invoiceNumber}</h3>
                    <p>Balance: ₹{balance.toLocaleString()}</p>
                  </div>
                  <button type="button" className="primary-button" onClick={() => handlePayInvoice(invoice)}>
                    Pay now
                  </button>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

export default Invoices

