import React, { useState, useEffect } from 'react'
import { useData } from '../../store/DataContext'

function OrdersPage() {
  const { products, suppliers } = useData()
  const [orderData, setOrderData] = useState(null)
  const [loading, setLoading] = useState(true)

  // Mock data for the order
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      // Generate order items based on products data
      const generatedItems = products.map((product, index) => {
        const supplier = suppliers.find(s => s.id === product.supplierId)
        return {
          id: index + 1,
          productName: product.name,
          supplier: supplier ? supplier.name : 'Не указан',
          quantity: 1, // Default quantity
          unit: product.unit,
          price: product.price,
          sum: product.price,
          deliveryDate: '2026-12-25', // Default delivery date
          originalPrice: product.price
        }
      })

      setOrderData({
        orderNumber: 'ЗАК-001234',
        customer: {
          name: 'ИП Петров Иван Иванович',
          inn: '7725012345',
          kpp: '772501001'
        },
        status: 'В обработке',
        items: generatedItems,
        total: generatedItems.reduce((sum, item) => sum + item.sum, 0),
        statusHistory: [
          { status: 'Новая заявка', date: '2026-12-20', description: 'Заявка принята' },
          { status: 'В обработке', date: '2026-12-20', description: 'Подбор товаров начат' },
          { status: 'Ожидание подбора', date: '2026-12-20', description: 'Ожидается подбор оставшихся товаров' }
        ]
      })
      setLoading(false)
    }, 500)
  }, [products, suppliers])

  if (loading) {
    return <div className="loading">Загрузка данных...</div>
  }

  return (
    <div className="order-page">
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
                <td>{item.supplier}</td>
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

export default OrdersPage