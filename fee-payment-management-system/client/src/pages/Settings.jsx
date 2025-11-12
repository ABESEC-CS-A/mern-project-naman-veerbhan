import { useState } from 'react'

const Settings = () => {
  const [preferences, setPreferences] = useState({
    reminders: true,
    digestEmail: false
  })

  const handleToggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <h1>Settings</h1>
        <p>Configure how FeePay works for you.</p>
      </header>

      <section className="card">
        <h2>Notifications</h2>
        <div className="setting-row">
          <div>
            <h3>Payment reminders</h3>
            <p>Receive reminders before invoice due dates.</p>
          </div>
          <button type="button" onClick={() => handleToggle('reminders')} className="toggle-button">
            {preferences.reminders ? 'On' : 'Off'}
          </button>
        </div>
        <div className="setting-row">
          <div>
            <h3>Monthly digest</h3>
            <p>Get a monthly email digest with all activity.</p>
          </div>
          <button type="button" onClick={() => handleToggle('digestEmail')} className="toggle-button">
            {preferences.digestEmail ? 'On' : 'Off'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default Settings

