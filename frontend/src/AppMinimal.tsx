import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

function AppMinimal() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>T.M.S - Team Management System</h1>
      <p>Development server is running!</p>

      <Routes>
        <Route path="/" element={
          <div>
            <h2>Welcome to T.M.S</h2>
            <p>The Team Management System is ready for development.</p>
            <a href="/login" style={{ color: '#1976d2', textDecoration: 'none' }}>
              Go to Login →
            </a>
          </div>
        } />

        <Route path="/login" element={
          <div>
            <h2>Login Page</h2>
            <p>Login functionality will be implemented here.</p>
            <a href="/" style={{ color: '#1976d2', textDecoration: 'none' }}>
              ← Back to Home
            </a>
          </div>
        } />

        <Route path="/dashboard" element={
          <div>
            <h2>Dashboard</h2>
            <p>Welcome to your dashboard!</p>
            <a href="/" style={{ color: '#1976d2', textDecoration: 'none' }}>
              ← Back to Home
            </a>
          </div>
        } />

        <Route path="*" element={
          <div>
            <h2>404 - Page Not Found</h2>
            <a href="/" style={{ color: '#1976d2', textDecoration: 'none' }}>
              ← Back to Home
            </a>
          </div>
        } />
      </Routes>
    </div>
  )
}

export default AppMinimal