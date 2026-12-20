import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './Layout'
import MainPage from './view/page/main'
import OrdersPage from './view/page/orders'
import OrderDetailPage from './view/page/order-detail'
import SettingsPage from './view/page/settings'

function App() {
  const location = useLocation()
  const [showRoutes, setShowRoutes] = useState(true)
  
  useEffect(() => {
    // Hide Routes when on OrderDetailPage
    if (location.pathname.startsWith('/orders/')) {
      setShowRoutes(false)
    } else {
      setShowRoutes(true)
    }
  }, [location.pathname])
  
  return (
    <div className="app">
      {showRoutes && (
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<MainPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="orders/:id" element={<OrderDetailPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      )}
      {!showRoutes && <OrderDetailPage />}
    </div>
  )
}

export default App