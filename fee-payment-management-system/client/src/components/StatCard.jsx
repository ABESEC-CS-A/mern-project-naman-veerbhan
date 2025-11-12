import './statCard.css'

const StatCard = ({ title, value, icon, helperText }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className="stat-card-icon">{icon}</span>
        <h3>{title}</h3>
      </div>
      <p className="stat-card-value">{value}</p>
      {helperText && <p className="stat-card-helper">{helperText}</p>}
    </div>
  )
}

export default StatCard

