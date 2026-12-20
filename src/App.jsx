import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import MainPage from './MainPage'
import SettingsPage from './SettingsPage'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App