import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import PollCreator from './components/PollCreator'
import PollDetails from './components/PollDetails'
import Analytics from './components/Analytics'
import UserProvider from './context/UserContext'
import PollProvider from './context/PollContext'

function App() {
  return (
    <UserProvider>
      <PollProvider>
        <div className="min-h-screen gradient-bg">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<PollCreator />} />
            <Route path="/poll/:id" element={<PollDetails />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </div>
      </PollProvider>
    </UserProvider>
  )
}

export default App