import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Modal from './components/Modal'
import fptLogo from '/FPT_logo.png'

// Utilities for date validation per Gregorian rules
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

function daysInMonth(month, year) {
  if (month === 2) return isLeapYear(year) ? 29 : 28
  if ([4, 6, 9, 11].includes(month)) return 30
  return 31
}

function App() {
  const [day, setDay] = useState('')
  const [month, setMonth] = useState('')
  const [year, setYear] = useState('')

  const [resultModal, setResultModal] = useState({ open: false, title: '', message: '' })
  const [confirmClose, setConfirmClose] = useState(false)

  // Update document title and prevent default window close (simulate confirm on custom Close btn)
  useEffect(() => {
    document.title = 'Date Time Checker'
  }, [])

  const parsed = useMemo(() => {
    const d = Number(day)
    const m = Number(month)
    const y = Number(year)
    return { d, m, y, dNaN: Number.isNaN(d), mNaN: Number.isNaN(m), yNaN: Number.isNaN(y) }
  }, [day, month, year])

  const validate = () => {
    // Day validation
    if (day.trim() === '' || parsed.dNaN) {
      return { ok: false, error: 'Day must be a number.' }
    }
    if (parsed.d < 1 || parsed.d > 31) {
      return { ok: false, error: 'Day is out of range (1-31).' }
    }

    // Month validation
    if (month.trim() === '' || parsed.mNaN) {
      return { ok: false, error: 'Month must be a number.' }
    }
    if (parsed.m < 1 || parsed.m > 12) {
      return { ok: false, error: 'Month is out of range (1-12).' }
    }

    // Year validation
    if (year.trim() === '' || parsed.yNaN) {
      return { ok: false, error: 'Year must be a number.' }
    }
    if (parsed.y < 1000 || parsed.y > 3000) {
      return { ok: false, error: 'Year is out of range (1000-3000).' }
    }

    // Logical date validation
    const dim = daysInMonth(parsed.m, parsed.y)
    if (parsed.d > dim) {
      return { ok: false, error: `The date ${formatDMY(parsed.d, parsed.m, parsed.y)} is invalid.` }
    }

    return { ok: true }
  }

  const formatDMY = (d, m, y) => `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`

  const onCheck = () => {
    const v = validate()
    if (!v.ok) {
      setResultModal({ open: true, title: 'Error', message: v.error })
      return
    }
    const msg = `The date ${formatDMY(parsed.d, parsed.m, parsed.y)} is valid.`
    setResultModal({ open: true, title: 'Result', message: msg })
  }

  const onClear = () => {
    setDay('')
    setMonth('')
    setYear('')
  }

  const onCloseApp = () => {
    setConfirmClose(true)
  }

  const confirmExit = () => {
    setConfirmClose(false)
    // In web app we cannot close the tab programmatically in most cases; instead, simulate exit by clearing and showing a message
    onClear()
    setResultModal({ open: true, title: 'Exit', message: 'Application would exit (simulated in web version).' })
  }

  return (
    <div className="dtc-container">
      <header className="dtc-header">
        <div className="header-left">
          <img src={fptLogo} alt="FPT Logo" className="fu-logo" />
          <h1 className="title">Date Time Checker</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-danger btn-close" onClick={onCloseApp} title="Close">X</button>
        </div>
      </header>

      <main className="dtc-form">
        <div className="form-row">
          <label htmlFor="day">Day</label>
          <input
            id="day"
            type="text"
            inputMode="numeric"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            placeholder="1-31"
          />
        </div>
        <div className="form-row">
          <label htmlFor="month">Month</label>
          <input
            id="month"
            type="text"
            inputMode="numeric"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            placeholder="1-12"
          />
        </div>
        <div className="form-row">
          <label htmlFor="year">Year</label>
          <input
            id="year"
            type="text"
            inputMode="numeric"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="1000-3000"
          />
        </div>

        <div className="actions">
          <button className="btn btn-secondary" onClick={onClear}>Clear</button>
          <button className="btn btn-primary" onClick={onCheck}>Check</button>
        </div>
      </main>

      <Modal
        open={resultModal.open}
        title={resultModal.title}
        message={resultModal.message}
        onClose={() => setResultModal({ open: false, title: '', message: '' })}
      />

      <Modal
        open={!!confirmClose}
        type="confirm"
        title="Confirm"
        message="Do you really want to exit?"
        onClose={() => setConfirmClose(false)}
        onConfirm={confirmExit}
      />
    </div>
  )
}

export default App
