import { Routes, Route, NavLink } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useState } from 'react'
import PatternList    from './pages/PatternList'
import PatternForm    from './pages/PatternForm'
import PatternDetail  from './pages/PatternDetail'
import GenerateNumber from './pages/GenerateNumber'
import GenerationLog  from './pages/GenerationLog'
import './App.css'

const INST_KEY = 'np_institution_id'

export default function App() {
  const [institutionId, setInstitutionId] = useState(
    () => localStorage.getItem(INST_KEY) || 'INST01'
  )

  function handleInstChange(e) {
    setInstitutionId(e.target.value)
    localStorage.setItem(INST_KEY, e.target.value)
  }

  return (
    <div className="app-shell">

      <aside className="sidebar">
        <div className="sidebar-logo">
          <h1>Number Patterns</h1>
          <span>Config Studio</span>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Main</div>

          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <svg className="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 4a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2V4zM2 10a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
            </svg>
            Patterns
          </NavLink>

          <NavLink to="/patterns/new" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <svg className="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"/>
            </svg>
            New Pattern
          </NavLink>

          <NavLink to="/generate" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <svg className="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
            </svg>
            Generate Number
          </NavLink>

          <NavLink to="/log" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <svg className="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
            </svg>
            Generation Log
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
            Institution
          </div>
          <div className="inst-badge">
            <div className="inst-dot" />
            <input
              value={institutionId}
              onChange={handleInstChange}
              title="Click to change institution ID"
              style={{
                background: 'none', border: 'none', outline: 'none',
                color: 'var(--text2)', fontFamily: 'var(--mono)',
                fontSize: '11px', cursor: 'text', width: '100%',
              }}
            />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/"                  element={<PatternList    institutionId={institutionId} />} />
          <Route path="/patterns/new"      element={<PatternForm    institutionId={institutionId} />} />
          <Route path="/patterns/:id"      element={<PatternDetail  institutionId={institutionId} />} />
          <Route path="/patterns/:id/edit" element={<PatternForm    institutionId={institutionId} />} />
          <Route path="/generate"          element={<GenerateNumber institutionId={institutionId} />} />
          <Route path="/log"               element={<GenerationLog  institutionId={institutionId} />} />
        </Routes>
      </main>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--bg3)',
            color: 'var(--text)',
            border: '1px solid var(--border2)',
            fontFamily: 'var(--sans)',
            fontSize: '13px',
          },
          duration: 3000,
        }}
      />
    </div>
  )
}