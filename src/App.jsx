import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import MainPage from './view/page/main'
import OrdersPage from './view/page/orders'
import SettingsPage from './view/page/settings'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App