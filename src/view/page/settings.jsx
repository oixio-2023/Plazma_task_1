import React, { useState } from 'react'
import { useData } from './../../store/DataContext'

function SettingsPage() {
  const { products, suppliers, addProduct, addSupplier, updateProduct, updateSupplier, deleteProduct, deleteSupplier } = useData()
  const [newProduct, setNewProduct] = useState({
    name: '',
    supplierId: '',
    price: '',
    unit: 'шт'
  })
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contact: '',
    address: ''
  })
  const [editingProduct, setEditingProduct] = useState(null)
  const [editingSupplier, setEditingSupplier] = useState(null)

  const handleAddProduct = (e) => {
    e.preventDefault()
    if (newProduct.name && newProduct.supplierId && newProduct.price) {
      const product = {
        id: products.length + 1,
        ...newProduct,
        price: parseFloat(newProduct.price)
      }
      addProduct(product)
      setNewProduct({ name: '', supplierId: '', price: '', unit: 'шт' })
    }
  }

  const handleAddSupplier = (e) => {
    e.preventDefault()
    if (newSupplier.name && newSupplier.contact) {
      const supplier = {
        id: suppliers.length + 1,
        ...newSupplier
      }
      addSupplier(supplier)
      setNewSupplier({ name: '', contact: '', address: '' })
    }
  }

  const handleUpdateProduct = (e) => {
    e.preventDefault()
    if (editingProduct.name && editingProduct.supplierId && editingProduct.price) {
      updateProduct({
        ...editingProduct,
        price: parseFloat(editingProduct.price)
      })
      setEditingProduct(null)
    }
  }

  const handleUpdateSupplier = (e) => {
    e.preventDefault()
    if (editingSupplier.name && editingSupplier.contact) {
      updateSupplier(editingSupplier)
      setEditingSupplier(null)
    }
  }

  const handleDeleteProduct = (id) => {
    deleteProduct(id)
  }

  const handleDeleteSupplier = (id) => {
    deleteSupplier(id)
  }

  return (
    <div className="settings-page">
      <h1>Настройки хранилища данных</h1>
      
      <div className="data-section">
        <h2>Товары</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Наименование</th>
              <th>Поставщик</th>
              <th>Цена</th>
              <th>Ед. изм.</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{suppliers.find(s => s.id === product.supplierId)?.name || 'Не указан'}</td>
                <td>{product.price.toLocaleString()} ₽</td>
                <td>{product.unit}</td>
                <td>
                  <button onClick={() => setEditingProduct(product)}>Изменить</button>
                  <button onClick={() => handleDeleteProduct(product.id)}>Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {editingProduct ? (
          <div className="edit-form">
            <h3>Редактировать товар</h3>
            <form onSubmit={handleUpdateProduct}>
              <input
                type="text"
                placeholder="Наименование товара"
                value={editingProduct.name}
                onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                required
              />
              <select
                value={editingProduct.supplierId}
                onChange={(e) => setEditingProduct({...editingProduct, supplierId: e.target.value})}
                required
              >
                <option value="">Выберите поставщика</option>
                {suppliers.map(supplier => (
                  <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Цена"
                value={editingProduct.price}
                onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                required
              />
              <select
                value={editingProduct.unit}
                onChange={(e) => setEditingProduct({...editingProduct, unit: e.target.value})}
              >
                <option value="шт">шт</option>
                <option value="кг">кг</option>
                <option value="м">м</option>
              </select>
              <button type="submit">Сохранить изменения</button>
              <button type="button" onClick={() => setEditingProduct(null)}>Отмена</button>
            </form>
          </div>
        ) : (
          <>
            <h3>Добавить новый товар</h3>
            <form onSubmit={handleAddProduct} className="add-form">
              <input
                type="text"
                placeholder="Наименование товара"
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                required
              />
              <select
                value={newProduct.supplierId}
                onChange={(e) => setNewProduct({...newProduct, supplierId: e.target.value})}
                required
              >
                <option value="">Выберите поставщика</option>
                {suppliers.map(supplier => (
                  <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Цена"
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                required
              />
              <select
                value={newProduct.unit}
                onChange={(e) => setNewProduct({...newProduct, unit: e.target.value})}
              >
                <option value="шт">шт</option>
                <option value="кг">кг</option>
                <option value="м">м</option>
              </select>
              <button type="submit">Добавить товар</button>
            </form>
          </>
        )}
      </div>

      <div className="data-section">
        <h2>Поставщики</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Наименование</th>
              <th>Контакт</th>
              <th>Адрес</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map(supplier => (
              <tr key={supplier.id}>
                <td>{supplier.id}</td>
                <td>{supplier.name}</td>
                <td>{supplier.contact}</td>
                <td>{supplier.address}</td>
                <td>
                  <button onClick={() => setEditingSupplier(supplier)}>Изменить</button>
                  <button onClick={() => handleDeleteSupplier(supplier.id)}>Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {editingSupplier ? (
          <div className="edit-form">
            <h3>Редактировать поставщика</h3>
            <form onSubmit={handleUpdateSupplier}>
              <input
                type="text"
                placeholder="Наименование поставщика"
                value={editingSupplier.name}
                onChange={(e) => setEditingSupplier({...editingSupplier, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Контакт"
                value={editingSupplier.contact}
                onChange={(e) => setEditingSupplier({...editingSupplier, contact: e.target.value})}
                required
              />
              <textarea
                placeholder="Адрес"
                value={editingSupplier.address}
                onChange={(e) => setEditingSupplier({...editingSupplier, address: e.target.value})}
              ></textarea>
              <button type="submit">Сохранить изменения</button>
              <button type="button" onClick={() => setEditingSupplier(null)}>Отмена</button>
            </form>
          </div>
        ) : (
          <>
            <h3>Добавить нового поставщика</h3>
            <form onSubmit={handleAddSupplier} className="add-form">
              <input
                type="text"
                placeholder="Наименование поставщика"
                value={newSupplier.name}
                onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Контакт"
                value={newSupplier.contact}
                onChange={(e) => setNewSupplier({...newSupplier, contact: e.target.value})}
                required
              />
              <textarea
                placeholder="Адрес"
                value={newSupplier.address}
                onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})}
              ></textarea>
              <button type="submit">Добавить поставщика</button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default SettingsPage