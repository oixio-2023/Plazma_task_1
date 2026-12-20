import React, { createContext, useContext, useReducer } from 'react'

// Create context
const DataContext = createContext()

// Initial state
const initialState = {
  products: [
    { id: 1, name: 'Монитор LED 24"', supplierId: 1, price: 8500, unit: 'шт' },
    { id: 2, name: 'Клавиатура механическая', supplierId: 1, price: 3200, unit: 'шт' },
    { id: 3, name: 'Мышь беспроводная', supplierId: 1, price: 1200, unit: 'шт' },
    { id: 4, name: 'Флеш-накопитель 64 ГБ', supplierId: 2, price: 800, unit: 'шт' },
    { id: 5, name: 'Портативный SSD 256 ГБ', supplierId: 2, price: 3800, unit: 'шт' }
  ],
  suppliers: [
    { id: 1, name: 'TechStore', contact: 'info@techstore.ru', address: 'Москва, ул. Тверская, д. 10' },
    { id: 2, name: 'ElectroShop', contact: 'sales@electroshop.ru', address: 'Санкт-Петербург, ул. Невский пр., д. 25' },
    { id: 3, name: 'ComputerWorld', contact: 'support@computerworld.ru', address: 'Екатеринбург, ул. Ленина, д. 15' }
  ]
}

// Reducer function
const dataReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload]
      }
    case 'ADD_SUPPLIER':
      return {
        ...state,
        suppliers: [...state.suppliers, action.payload]
      }
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product => 
          product.id === action.payload.id ? action.payload : product
        )
      }
    case 'UPDATE_SUPPLIER':
      return {
        ...state,
        suppliers: state.suppliers.map(supplier => 
          supplier.id === action.payload.id ? action.payload : supplier
        )
      }
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload)
      }
    case 'DELETE_SUPPLIER':
      return {
        ...state,
        suppliers: state.suppliers.filter(supplier => supplier.id !== action.payload)
      }
    case 'UPDATE_PRODUCTS':
      return {
        ...state,
        products: action.payload
      }
    case 'UPDATE_SUPPLIERS':
      return {
        ...state,
        suppliers: action.payload
      }
    default:
      return state
  }
}

// Provider component
export const DataProvider = ({ children }) => {
  const [data, dispatch] = useReducer(dataReducer, initialState)

  // Actions
  const addProduct = (product) => {
    dispatch({ type: 'ADD_PRODUCT', payload: product })
  }

  const addSupplier = (supplier) => {
    dispatch({ type: 'ADD_SUPPLIER', payload: supplier })
  }

  const updateProduct = (product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product })
  }

  const updateSupplier = (supplier) => {
    dispatch({ type: 'UPDATE_SUPPLIER', payload: supplier })
  }

  const deleteProduct = (id) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id })
  }

  const deleteSupplier = (id) => {
    dispatch({ type: 'DELETE_SUPPLIER', payload: id })
  }

  const updateProducts = (products) => {
    dispatch({ type: 'UPDATE_PRODUCTS', payload: products })
  }

  const updateSuppliers = (suppliers) => {
    dispatch({ type: 'UPDATE_SUPPLIERS', payload: suppliers })
  }

  return (
    <DataContext.Provider value={{
      ...data,
      addProduct,
      addSupplier,
      updateProduct,
      updateSupplier,
      deleteProduct,
      deleteSupplier,
      updateProducts,
      updateSuppliers
    }}>
      {children}
    </DataContext.Provider>
  )
}

// Custom hook to use data context
export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}