import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { fetchProducts, addProduct as apiAdd, updateProduct as apiUpdate, deleteProduct as apiDelete } from '../services/api'

const DashboardContext = createContext(null)

export function DashboardProvider({ children }) {
  const [timeRange, setTimeRange] = useState('30 days')
  const [productsList, setProductsList] = useState([])
  const [loading, setLoading] = useState(true)
  const [logisticFilters, setLogisticFilters] = useState({
    status: 'All',
    carrier: 'All',
  })

  const loadProducts = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true)
      const products = await fetchProducts(7)
      setProductsList(products)
    } catch (err) {
      console.error('Failed to load products:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  const addProduct = async (product) => {
    const created = await apiAdd(product)
    setProductsList((prev) => [created, ...prev])
    return created
  }

  const updateProduct = async (id, product) => {
    const updated = await apiUpdate(id, product)
    setProductsList((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)))
    return updated
  }

  const deleteProduct = async (id) => {
    await apiDelete(id)
    setProductsList((prev) => prev.filter((p) => p.id !== id))
  }

  const setProducts = (products) => setProductsList(products)

  const updateLogisticFilter = (key, value) => {
    setLogisticFilters((prev) => ({ ...prev, [key]: value }))
  }

  const filterDelayedShipments = () => {
    setLogisticFilters((prev) => ({ ...prev, status: 'Delayed' }))
  }

  return (
    <DashboardContext.Provider
      value={{
        timeRange,
        setTimeRange,
        productsList,
        setProductsList: setProducts,
        loading,
        loadProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        logisticFilters,
        setLogisticFilters,
        updateLogisticFilter,
        filterDelayedShipments,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const ctx = useContext(DashboardContext)
  if (!ctx) throw new Error('useDashboard must be used within DashboardProvider')
  return ctx
}
