import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

const emptyItem = { label: '', amount: '' }

const CreateInvoice = () => {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({
    studentId: '',
    invoiceNumber: '',
    dueDate: dayjs().add(7, 'day').format('YYYY-MM-DD'),
    description: '',
    items: [{ ...emptyItem }]
  })
  const [status, setStatus] = useState({ type: null, message: '' })

  const isPermitted = user.role === 'admin' || user.role === 'accountant'

  useEffect(() => {
    const loadStudents = async () => {
      if (!isPermitted) return
      try {
        const { data } = await api.get('/students')
        setStudents(data)
      } catch (err) {
        setStatus({ type: 'error', message: 'Unable to load students.' })
      }
    }
    loadStudents()
  }, [isPermitted])

  if (!isPermitted) {
    return (
      <div className="page-stack">
        <p>You do not have permission to create invoices.</p>
      </div>
    )
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleItemChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedItems = [...prev.items]
      updatedItems[index] = { ...updatedItems[index], [field]: value }
      return { ...prev, items: updatedItems }
    })
  }

  const addItem = () => {
    setFormData((prev) => ({ ...prev, items: [...prev.items, { ...emptyItem }] }))
  }

  const removeItem = (index) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((_, itemIndex) => itemIndex !== index)
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: null, message: '' })

    try {
      const payload = {
        studentId: formData.studentId,
        invoiceNumber: formData.invoiceNumber,
        description: formData.description,
        dueDate: formData.dueDate,
        items: formData.items.map((item) => ({
          label: item.label,
          amount: Number(item.amount)
        }))
      }

      await api.post('/invoices', payload)

      setStatus({ type: 'success', message: 'Invoice created successfully.' })
      setFormData({
        studentId: '',
        invoiceNumber: '',
        dueDate: dayjs().add(7, 'day').format('YYYY-MM-DD'),
        description: '',
        items: [{ ...emptyItem }]
      })
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.message ?? 'Failed to create invoice.'
      })
    }
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <h1>Create Invoice</h1>
        <p>Generate a new invoice for a student.</p>
      </header>

      <form className="card form-grid" onSubmit={handleSubmit}>
        {status.message && (
          <p className={status.type === 'error' ? 'error-state' : 'success-message'}>{status.message}</p>
        )}

        <label>
          Student
          <select name="studentId" value={formData.studentId} onChange={handleChange} required>
            <option value="">Select student</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.user?.fullName} — {student.enrollmentId}
              </option>
            ))}
          </select>
        </label>

        <label>
          Invoice number
          <input name="invoiceNumber" value={formData.invoiceNumber} onChange={handleChange} required />
        </label>

        <label>
          Due date
          <input name="dueDate" type="date" value={formData.dueDate} onChange={handleChange} required />
        </label>

        <label className="full-width">
          Description
          <textarea name="description" value={formData.description} onChange={handleChange} rows={3} />
        </label>

        <div className="full-width">
          <h2>Invoice items</h2>
          {formData.items.map((item, index) => (
            <div key={index} className="item-row">
              <input
                placeholder="Label"
                value={item.label}
                onChange={(event) => handleItemChange(index, 'label', event.target.value)}
                required
              />
              <input
                placeholder="Amount"
                type="number"
                min="0"
                step="0.01"
                value={item.amount}
                onChange={(event) => handleItemChange(index, 'amount', event.target.value)}
                required
              />
              {formData.items.length > 1 && (
                <button type="button" className="link-button" onClick={() => removeItem(index)}>
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type="button" className="link-button" onClick={addItem}>
            + Add item
          </button>
        </div>

        <button type="submit" className="primary-button">
          Create invoice
        </button>
      </form>
    </div>
  )
}

export default CreateInvoice

