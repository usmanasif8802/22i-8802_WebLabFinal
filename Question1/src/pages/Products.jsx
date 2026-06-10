import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Search, Download, Plus, MoreHorizontal, SlidersHorizontal } from 'lucide-react'
import { useDashboard } from '../context/DashboardContext'
import { searchProducts } from '../services/api'

const ITEMS_PER_PAGE = 7

function formatDate() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const d = new Date()
  return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]}, ${d.getFullYear()}`
}

export default function Products() {
  const { productsList, setProductsList, deleteProduct, loading, loadProducts } = useDashboard()
  const [searchQuery, setSearchQuery] = useState('')
  const [selected, setSelected] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [actionMenu, setActionMenu] = useState(null)
  const [searching, setSearching] = useState(false)
  const hadSearch = useRef(false)

  const filtered = productsList
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
  const showTableLoading = (loading && productsList.length === 0) || searching

  useEffect(() => {
    if (!searchQuery.trim()) {
      if (hadSearch.current) {
        hadSearch.current = false
        loadProducts(true)
      }
      return
    }

    hadSearch.current = true
    const timer = setTimeout(async () => {
      setSearching(true)
      try {
        const results = await searchProducts(searchQuery)
        setProductsList(results)
        setCurrentPage(1)
      } catch (err) {
        console.error(err)
      } finally {
        setSearching(false)
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [searchQuery, setProductsList, loadProducts])

  useEffect(() => {
    const closeMenu = () => setActionMenu(null)
    if (actionMenu) {
      document.addEventListener('click', closeMenu)
      return () => document.removeEventListener('click', closeMenu)
    }
  }, [actionMenu])

  const toggleSelect = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const toggleAll = () => {
    setSelected(selected.length === paginated.length ? [] : paginated.map((p) => p.id))
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id)
      setActionMenu(null)
    }
  }

  const getStockStatus = (stock) => {
    if (stock === 0) return { label: 'Out of Stock', className: 'badge badge--danger' }
    if (stock < 10) return { label: 'Low Stock', className: 'badge badge--warning' }
    return { label: 'In Stock', className: 'badge badge--success' }
  }

  return (
    <div className="page-content space-y-5">
      <div className="mb-7 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="page-title">Products</h1>
        <p className="breadcrumb">Home › Products</p>
      </div>

      <div className="dashboard-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8ecf3] p-5 sm:p-6">
          <div>
            <h2 className="card-title">Products List</h2>
            <p className="card-subtitle">Track your store&apos;s progress to boost your sales.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn-secondary flex items-center gap-2 px-4 py-2">
              <Download size={16} />
              Export
            </button>
            <Link to="/products/add" className="btn-primary flex items-center gap-2 px-4 py-2">
              <Plus size={16} />
              Add Product
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8ecf3] px-5 py-4 sm:px-6">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#98a2b3]" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              className="form-input w-full min-w-0 py-2 pl-9 pr-4 sm:w-64 sm:min-w-[220px]"
            />
          </div>
          <button type="button" className="btn-secondary px-3 py-2 text-sm">
            <SlidersHorizontal size={16} />
            Filter
          </button>
        </div>

        <div className="table-scroll">
          <table className="data-table data-table--padded min-w-[640px]">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selected.length === paginated.length && paginated.length > 0}
                    onChange={toggleAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th>Products</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {showTableLoading ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-400">
                    {searching ? 'Searching products...' : 'Loading products...'}
                  </td>
                </tr>
              ) : paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-400">
                    No products found
                  </td>
                </tr>
              ) : (
                paginated.map((product) => {
                  const status = getStockStatus(product.stock ?? 0)
                  return (
                    <tr key={product.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selected.includes(product.id)}
                          onChange={() => toggleSelect(product.id)}
                          className="rounded border-gray-300"
                        />
                      </td>
                      <td className="max-w-[200px]">
                        <div className="flex min-w-0 items-center gap-3">
                          <img src={product.thumbnail} alt={product.title} className="h-10 w-10 shrink-0 rounded-lg border border-[#e8ecf3] object-cover" />
                          <span className="truncate font-medium text-[#101828]">{product.title}</span>
                        </div>
                      </td>
                      <td className="capitalize">{product.category}</td>
                      <td>{product.brand || 'N/A'}</td>
                      <td className="font-semibold text-[#101828]">${product.price?.toLocaleString()}</td>
                      <td>
                        <span className={status.className}>{status.label}</span>
                      </td>
                      <td className="text-[#667085]">{formatDate()}</td>
                      <td className="relative">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setActionMenu(actionMenu === product.id ? null : product.id)
                          }}
                          className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                        >
                          <MoreHorizontal size={18} />
                        </button>
                        {actionMenu === product.id && (
                          <div className="absolute right-4 top-10 z-10 w-36 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                            <Link
                              to={`/products/edit/${product.id}`}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              onClick={() => setActionMenu(null)}
                            >
                              Update
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDelete(product.id)}
                              className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e8ecf3] px-5 py-4 sm:px-6">
          <p className="text-sm text-[#667085]">
            Showing {filtered.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1} to{' '}
            {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex max-w-full flex-wrap items-center justify-end gap-1 overflow-x-auto">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm disabled:opacity-40"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  currentPage === page
                    ? 'bg-[#465fff] text-white'
                    : 'border border-[#e8ecf3] text-[#667085] hover:bg-[#f9fafb]'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
