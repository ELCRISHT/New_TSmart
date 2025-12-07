import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Upcoming from './pages/Upcoming'
import Previous from './pages/Previous'
import Recordings from './pages/Recordings'
import PersonalRoom from './pages/PersonalRoom'
import Conference from './pages/Conference'
import AccountSettings from './pages/AccountSettings'

export default function App(){
  return (
    <div className="container">
      <nav>
        <Link to="/">Dashboard</Link>
        <Link to="/upcoming">Upcoming</Link>
        <Link to="/previous">Previous</Link>
        <Link to="/recordings">Recordings</Link>
        <Link to="/personal">Personal Room</Link>
        <Link to="/account">Account</Link>
        <div style={{flex:1}} />
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/previous" element={<Previous />} />
        <Route path="/recordings" element={<Recordings />} />
        <Route path="/personal" element={<PersonalRoom />} />
        <Route path="/conference/:roomId" element={<Conference />} />
        <Route path="/account" element={<AccountSettings />} />
      </Routes>
    </div>
  )
}
