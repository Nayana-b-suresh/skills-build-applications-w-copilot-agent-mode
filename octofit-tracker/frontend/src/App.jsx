import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Teams from './components/Teams.jsx'
import Users from './components/Users.jsx'
import Workouts from './components/Workouts.jsx'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/users"><span className="brand-mark">O</span><span>Octofit Tracker</span></NavLink>
        <span className="status-pill"><span className="status-dot" /> Live workspace</span>
      </header>
      <div className="app-layout">
        <aside className="sidebar" aria-label="Primary navigation">
          <p className="eyebrow">Workspace</p>
          <nav className="nav-list">
            <NavLink to="/users" className="nav-link">Users <span>01</span></NavLink>
            <NavLink to="/teams" className="nav-link">Teams <span>02</span></NavLink>
            <NavLink to="/activities" className="nav-link">Activities <span>03</span></NavLink>
            <NavLink to="/leaderboard" className="nav-link">Leaderboard <span>04</span></NavLink>
            <NavLink to="/workouts" className="nav-link">Workouts <span>05</span></NavLink>
          </nav>
          <div className="sidebar-note"><span className="sidebar-note-label">Today&apos;s focus</span><strong>Move together.</strong><p>Track the small wins that build a stronger team.</p></div>
        </aside>
        <main className="content-area">
          <Routes>
            <Route path="/users" element={<Users />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="*" element={<Navigate to="/users" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
