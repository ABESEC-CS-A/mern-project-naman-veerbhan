import dayjs from 'dayjs'
import './table.css'

const StatusBadge = ({ status }) => {
  const palette = {
    paid: 'badge-success',
    partial: 'badge-warning',
    unpaid: 'badge-neutral',
    overdue: 'badge-danger'
  }

  return <span className={`status-badge ${palette[status] ?? 'badge-neutral'}`}>{status}</span>
}

const InvoicesTable = ({ invoices = [] }) => {
  if (!invoices.length) {
    return <p className="empty-state">No invoices yet.</p>
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Student</th>
            <th>Amount Due</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice._id}>
              <td>{invoice.invoiceNumber}</td>
              <td>{invoice.student?.user?.fullName ?? '—'}</td>
              <td>₹{invoice.amountDue.toLocaleString()}</td>
              <td>{dayjs(invoice.dueDate).format('DD MMM YYYY')}</td>
              <td>
                <StatusBadge status={invoice.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default InvoicesTable

