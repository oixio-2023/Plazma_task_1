import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import './../../assets/style/order-detail.css'

// Mock data for demonstration - in real app this would come from API or store
const mockOrderData = {
  "number": "853933",
  "paymentStatus": "unpaid",
  "processedCount": 9,
  "totalCount": 10,
  "currency": "RUB",
  "totalKopecks": 13178600,
  "payer": {
    "name": "ООО Учебный покупатель",
    "inn": "0000000000",
    "kpp": "000000000",
    "address": "Учебный адрес, дом 0",
    "email": "buyer@example.com",
    "isFictional": true,
    "note": "Вымышленные учебные реквизиты. Не для реальных платежей."
  },
  "invoice": {
    "number": "DEMO-853933",
    "filename": "invoice-demo.pdf",
    "url": "/materials/invoice-demo.pdf",
    "isTraining": true,
    "note": "Учебный счёт. Не для реальных платежей."
  },
  "items": [
    {
      "id": 1,
      "clientName": "Труба НПВХ для наружной канализации SN4 Ду110, 3 м",
      "supplierName": "Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм",
      "supplierSku": "DEMO-001",
      "quantity": 8,
      "unit": "шт.",
      "unitPriceKopecks": 203800,
      "lineTotalKopecks": 1630400,
      "shippingEta": "2-3 рабочих дня после оплаты",
      "status": "matched"
    },
    {
      "id": 2,
      "clientName": "Труба НПВХ SN4 Ду110, 2 м",
      "supplierName": "Труба ПВХ для наружной канализации DN110 SN4, 2000 мм",
      "supplierSku": "DEMO-002",
      "quantity": 32,
      "unit": "шт.",
      "unitPriceKopecks": 90500,
      "lineTotalKopecks": 2896000,
      "shippingEta": "2-3 рабочих дня после оплаты",
      "status": "matched"
    },
    {
      "id": 3,
      "clientName": "Отвод DN110 45°",
      "supplierName": "Отвод ПВХ для наружной канализации DN110, 45°",
      "supplierSku": "DEMO-003",
      "quantity": 12,
      "unit": "шт.",
      "unitPriceKopecks": 41000,
      "lineTotalKopecks": 492000,
      "shippingEta": "2-3 рабочих дня после оплаты",
      "status": "matched"
    },
    {
      "id": 4,
      "clientName": "Отвод DN110 87°",
      "supplierName": "Отвод ПВХ для наружной канализации DN110, 87°",
      "supplierSku": "DEMO-004",
      "quantity": 10,
      "unit": "шт.",
      "unitPriceKopecks": 45500,
      "lineTotalKopecks": 455000,
      "shippingEta": "2-3 рабочих дня после оплаты",
      "status": "matched"
    },
    {
      "id": 5,
      "clientName": "Тройник DN110 45°",
      "supplierName": "Тройник ПВХ для наружной канализации DN110, 45°",
      "supplierSku": "DEMO-005",
      "quantity": 6,
      "unit": "шт.",
      "unitPriceKopecks": 98000,
      "lineTotalKopecks": 588000,
      "shippingEta": "2-3 рабочих дня после оплаты",
      "status": "matched"
    },
    {
      "id": 6,
      "clientName": "Муфта DN110",
      "supplierName": "Муфта ПВХ соединительная для наружной канализации DN110",
      "supplierSku": "DEMO-006",
      "quantity": 14,
      "unit": "шт.",
      "unitPriceKopecks": 26500,
      "lineTotalKopecks": 371000,
      "shippingEta": "2-3 рабочих дня после оплаты",
      "status": "matched"
    },
    {
      "id": 7,
      "clientName": "Заглушка DN110",
      "supplierName": "Заглушка ПВХ для наружной канализации DN110",
      "supplierSku": "DEMO-007",
      "quantity": 8,
      "unit": "шт.",
      "unitPriceKopecks": 19000,
      "lineTotalKopecks": 152000,
      "shippingEta": "2-3 рабочих дня после оплаты",
      "status": "matched"
    },
    {
      "id": 8,
      "clientName": "Труба DN160, 3 м",
      "supplierName": "Труба ПВХ для наружной канализации DN160 SN4, 3000 мм",
      "supplierSku": "DEMO-008",
      "quantity": 10,
      "unit": "шт.",
      "unitPriceKopecks": 487000,
      "lineTotalKopecks": 4870000,
      "shippingEta": "5-7 рабочих дней после оплаты",
      "status": "matched"
    },
    {
      "id": 9,
      "clientName": "Клапан обратный DN110",
      "supplierName": "Клапан обратный канализационный DN110",
      "supplierSku": "DEMO-009",
      "quantity": 2,
      "unit": "шт.",
      "unitPriceKopecks": 862100,
      "lineTotalKopecks": 1724200,
      "shippingEta": "5-7 рабочих дней после оплаты",
      "status": "matched"
    },
    {
      "id": 10,
      "clientName": "Тройник DN160/110 45°",
      "supplierName": null,
      "supplierSku": null,
      "quantity": 4,
      "unit": "шт.",
      "unitPriceKopecks": null,
      "lineTotalKopecks": null,
      "shippingEta": null,
      "status": "pending"
    }
  ],
  "processingNote": "Девять позиций подобраны, одна ожидает подбора. Статусы и их представление покупателю продумайте самостоятельно."
}

function OrderDetailPage() {
  const { id } = useParams()
  const [orderData, setOrderData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    try {
      // In a real implementation, this would fetch from API or store
      // For now we'll use mock data
      setTimeout(() => {
        setOrderData(mockOrderData)
        setLoading(false)
      }, 500)
    } catch (err) {
      setError('Ошибка при загрузке данных заказа')
      setLoading(false)
      console.error('Error loading order data:', err)
    }
  }, [id])

  if (loading) {
    return <div className="loading">Загрузка данных...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  // Calculate total in rubles
  const totalRubles = orderData.totalKopecks / 100

  // Function to get status badge class
  const getStatusClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending'
      case 'matched': return 'status-matched'
      case 'processing': return 'status-processing'
      case 'completed': return 'status-completed'
      default: return 'status-default'
    }
  }

  // Function to get status text
  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Ожидает подбора'
      case 'matched': return 'Подобран'
      case 'processing': return 'В обработке'
      case 'completed': return 'Завершено'
      default: return 'Неизвестно'
    }
  }

  return (
    <div className='order-detail-page'>
      <h1>Страница заказа: {orderData.number}</h1>
      
      <div className='status-info'>
        <h3>Статус обработки:</h3>
        <span className={`status-badge ${getStatusClass('completed')}`}>
          {getStatusText('completed')}
        </span>
        <p className='processing-note'>{orderData.processingNote}</p>
      </div>

      <div className='items-section-decktop'>
        <h2>Товарные позиции</h2>
        {orderData.items.map(item => (


          <div  className={`items-block ${item.status === 'pending' ? 'pending-item' : ''}`} >
            
            <div className={`status-badge ${getStatusClass(item.status)}`}>
              {getStatusText(item.status)}
            </div>
            <div className='product-name'>
              <div className='supplier-name'>{item.supplierName || '-'}</div>
              <div className='client-name'>{item.clientName}</div>
            </div>
            <div className='adve'>
              <div className='price'>{item.unitPriceKopecks ? (item.unitPriceKopecks / 100).toLocaleString() : '-'} ₽</div>
              <div className='count'>{item.quantity} {item.unit}</div>
              <div className='sum'>{item.lineTotalKopecks ? (item.lineTotalKopecks / 100).toLocaleString() : '-'} ₽</div>
            </div>
            
            <div className='delivery'>Доставка: {item.shippingEta || '-'} </div>
          </div>
          ))}
      </div>
      
      <div className='total'>
        <h3>Итог: {totalRubles.toLocaleString()} ₽</h3>
        <p className='total-note'>Сумма может измениться в зависимости от подбора товаров</p>
      </div>

      <div className='invoice-section'>
        <h2>Счёт: {orderData.invoice.number}</h2>
        <div className='actions'>
          <button className='download-btn' onClick={() => {
            // In a real app, this would trigger download of the PDF file
            window.open(orderData.invoice.url, '_blank')
          }}>
            Скачать счёт (PDF)
          </button>
        </div>
      </div>

      <div className='customer-info'>
        <h3>Реквизиты покупателя:</h3>
        <p><strong>Наименование:</strong> {orderData.payer.name}</p>
        <p><strong>ИНН:</strong> {orderData.payer.inn}</p>
        <p><strong>КПП:</strong> {orderData.payer.kpp}</p>
        <p><strong>Email:</strong> {orderData.payer.email}</p>
      </div>
      
    </div>
  )
}

export default OrderDetailPage