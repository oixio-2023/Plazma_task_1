import React, { useState, useEffect } from 'react'

function MainPage() {
  const [orderData, setOrderData] = useState(null)
  const [loading, setLoading] = useState(true)

  // Mock data for the order
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setOrderData({
        orderNumber: 'ЗАК-001234',
        customer: {
          name: 'ИП Петров Иван Иванович',
          inn: '7725012345',
          kpp: '772501001'
        },
        status: 'В обработке',
        items: [
          { id: 1, productName: 'Монитор LED 24"', supplier: 'TechStore', quantity: 2, unit: 'шт', price: 8500, sum: 17000, deliveryDate: '2026-12-25', originalPrice: 8500 },
          { id: 2, productName: 'Клавиатура механическая', supplier: 'TechStore', quantity: 1, unit: 'шт', price: 3200, sum: 3200, deliveryDate: '2026-12-25', originalPrice: 3200 },
          { id: 3, productName: 'Мышь беспроводная', supplier: 'TechStore', quantity: 3, unit: 'шт', price: 1200, sum: 3600, deliveryDate: '2026-12-25', originalPrice: 1200 },
          { id: 4, productName: 'Флеш-накопитель 64 ГБ', supplier: 'TechStore', quantity: 5, unit: 'шт', price: 800, sum: 4000, deliveryDate: '2026-12-25', originalPrice: 800 },
          { id: 5, productName: 'Портативный SSD 256 ГБ', supplier: 'TechStore', quantity: 2, unit: 'шт', price: 3800, sum: 7600, deliveryDate: '2026-12-25', originalPrice: 3800 },
          { id: 6, productName: 'USB-хаб 7 портов', supplier: 'TechStore', quantity: 1, unit: 'шт', price: 1500, sum: 1500, deliveryDate: '2026-12-25', originalPrice: 1500 },
          { id: 7, productName: 'Кабель HDMI 2м', supplier: 'TechStore', quantity: 4, unit: 'шт', price: 350, sum: 1400, deliveryDate: '2026-12-25', originalPrice: 350 },
          { id: 8, productName: 'Зарядное устройство 20В', supplier: 'TechStore', quantity: 2, unit: 'шт', price: 1800, sum: 3600, deliveryDate: '2026-12-25', originalPrice: 1800 },
          { id: 9, productName: 'Колонки Bluetooth', supplier: 'TechStore', quantity: 1, unit: 'шт', price: 2800, sum: 2800, deliveryDate: '2026-12-25', originalPrice: 2800 },
          { id: 10, productName: 'Ожидает подбора', supplier: '', quantity: 1, unit: 'шт', price: 0, sum: 0, deliveryDate: '', originalPrice: 0 }
        ],
        total: 43500,
        statusHistory: [
          { status: 'Новая заявка', date: '2026-12-20', description: 'Заявка принята' },
          { status: 'В обработке', date: '2026-12-20', description: 'Подбор товаров начат' },
          { status: 'Ожидание подбора', date: '2026-12-20', description: 'Ожидается подбор оставшихся товаров' }
        ]
      })
      setLoading(false)
    }, 500)
  }, [])

  if (loading) {
    return <div className="loading">Загрузка данных...</div>
  }

  return (
    <div className="main-page">
      <h1>Кабинет покупателя</h1>
      
      <div className="order-info">
        <h2>Номер заявки: {orderData.orderNumber}</h2>
        <div className="customer-info">
          <h3>Реквизиты покупателя:</h3>
          <p><strong>Наименование:</strong> {orderData.customer.name}</p>
          <p><strong>ИНН:</strong> {orderData.customer.inn}</p>
          <p><strong>КПП:</strong> {orderData.customer.kpp}</p>
        </div>
        
        <div className="status-info">
          <h3>Статус обработки:</h3>
          <p className="status">{orderData.status}</p>
        </div>
      </div>

      <div className="items-section">
        <h2>Товарные позиции</h2>
        <table className="items-table">
          <thead>
            <tr>
              <th>Наименование</th>
              <th>Поставщик</th>
              <th>Кол-во</th>
              <th>Цена до изменения</th>
              <th>Цена после изменения</th>
              <th>Сумма</th>
              <th>Срок отгрузки</th>
            </tr>
          </thead>
          <tbody>
            {orderData.items.map(item => (
              <tr key={item.id}>
                <td>{item.productName}</td>
                <td>{item.supplier || 'Ожидает подбора'}</td>
                <td>{item.quantity} {item.unit}</td>
                <td>{item.originalPrice.toLocaleString()} ₽</td>
                <td>{item.price.toLocaleString()} ₽</td>
                <td>{item.sum.toLocaleString()} ₽</td>
                <td>{item.deliveryDate || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="total">
          <h3>Итог: {orderData.total.toLocaleString()} ₽</h3>
        </div>
      </div>

      <div className="status-history">
        <h2>История статусов</h2>
        <ul>
          {orderData.statusHistory.map((status, index) => (
            <li key={index}>
              <strong>{status.status}</strong> ({status.date}) - {status.description}
            </li>
          ))}
        </ul>
      </div>

      <div className="actions">
        <button className="download-btn">Скачать счёт</button>
      </div>
    </div>
  )
}

export default MainPage