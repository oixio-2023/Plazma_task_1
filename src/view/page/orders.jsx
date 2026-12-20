import React, { useState, useEffect } from 'react'

function OrdersPage() {
  const [orders, setOrders] = useState(null)
  const [loading, setLoading] = useState(true)

  // Mock data for the orders list
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {

      // Generate mock order data based on products and suppliers
      const generatedOrders = [
        {
          number: '853933',
          paymentStatus: 'unpaid',
          processedCount: 9,
          totalCount: 10,
          currency: 'RUB',
          totalKopecks: 13178600,
        },
        ...Array.from({ length: 5 }, (_, i) => ({
          number: `853933${10 + i}`,
          paymentStatus: i % 2 === 0 ? 'paid' : 'unpaid',
          processedCount: Math.floor(Math.random() * 10) + 1,
          totalCount: 10,
          currency: 'RUB',
          totalKopecks: Math.floor(Math.random() * 10000000) + 1000000,
        }))
      ];

      // console.log(1);
      
      setOrders(generatedOrders)
      setLoading(false)
    }, 1500)
  })

  if (loading) {
    return <div className="loading">Загрузка данных...</div>
  }

  // Calculate total amount in kopecks
  const totalKopecks = orders.reduce((sum, order) => sum + order.totalKopecks, 0);

  return (
    <div className="orders-page">
      <h1>Список заказов </h1>
      <div>Общая сумма: {(totalKopecks / 100).toLocaleString()} ₽</div>
      {orders && orders.length > 0 ? (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Номер заказа</th>
              <th>Статус оплаты</th>
              <th>Общее количество</th>
              <th>Количество обработанных</th>
              <th>Сумма</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.number}>
                <td>{order.number}</td>
                <td>{order.paymentStatus === 'paid' ? 'Оплачен' : 'Не оплачен'}</td>
                <td>{order.totalCount}</td>
                <td>{order.processedCount}</td>
                <td>{(order.totalKopecks / 100).toLocaleString()} ₽</td>
                <td><button onClick={() => window.location.href = `/orders/${order.number}`}>Просмотреть</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Нет доступных заказов</p>
      )}
    </div>
  )
}

export default OrdersPage