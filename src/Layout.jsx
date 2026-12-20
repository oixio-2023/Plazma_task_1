import React from 'react'
import { Outlet, Link } from 'react-router-dom'

function Layout() {
  return (
    <div className="layout">
      <nav className="navigation">
        <ul>
          <li><Link to="/">Главная</Link></li>
          <li><Link to="/orders">Заказы</Link></li>
          <li><Link to="/settings">Настройки</Link></li>
        </ul>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout