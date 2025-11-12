import dayjs from 'dayjs'
import './table.css'

const PaymentsTable = ({ payments = [] }) => {
  if (!payments.length) {
    return <p className="empty-state">No payments recorded yet.</p>
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Invoice</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Reference</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment._id}>
              <td>{dayjs(payment.paymentDate).format('DD MMM YYYY')}</td>
              <td>{payment.invoice?.invoiceNumber ?? '—'}</td>
              <td>₹{payment.amount.toLocaleString()}</td>
              <td>{payment.method}</td>
              <td>{payment.referenceNumber ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default PaymentsTable

