import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LINKS: [string, string][] = [['/', 'Home'], ['/scan', 'Injury scan'], ['/sos', 'SOS'], ['/assistant', 'Assistant'], ['/seniors', 'Seniors'], ['/aid', 'First aid']]

export default function Layout() {
  const { user, logout } = useAuth()
  return (
    <>
      <header>
        <div className="bar">
          <NavLink className="logo" to="/">SMART CARE<small>Injury &amp; senior health</small></NavLink>
          <nav>
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}>{label}</NavLink>
            ))}
          </nav>
          <span className="who">Hi, {user?.name}</span>
          <button className="btn alt" onClick={logout}>Log out</button>
        </div>
      </header>
      <main>
        <Outlet />
        <p className="note">SMART CARE is a demonstration prototype. AI results are simulated and are not a medical diagnosis. In an emergency, call 112 (India) or your local emergency number.</p>
      </main>
    </>
  )
}
