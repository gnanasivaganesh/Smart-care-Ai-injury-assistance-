import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import RequireAuth from './components/RequireAuth'
import Login from './pages/Login'
import Home from './pages/Home'
import InjuryScan from './pages/InjuryScan'
import SOS from './pages/SOS'
import Assistant from './pages/Assistant'
import Seniors from './pages/Seniors'
import FirstAid from './pages/FirstAid'

export default function App() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="scan" element={<InjuryScan />} />
          <Route path="sos" element={<SOS />} />
          <Route path="assistant" element={<Assistant />} />
          <Route path="seniors" element={<Seniors />} />
          <Route path="aid" element={<FirstAid />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
