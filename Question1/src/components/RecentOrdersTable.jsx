import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useDashboard } from '../context/DashboardContext'

const COUNTRIES = ['🇺🇸 USA', '🇫🇷 France', '🇬🇧 UK', '🇩🇪 Germany', '🇯🇵 Japan']
const ORDER_STATUSES = ['Delivered', 'Pending', 'Canceled']

function getBadgeClass(status) {
  switch (status) {
    case 'Delivered': return 'badge badge--success'
    case 'Pending': return 'badge badge--warning'
    case 'Canceled': return 'badge badge--danger'
    default: return 'badge badge--neutral'
  }
}

export default function RecentOrdersTable({
  title = 'Recent Orders',
  limit = 5,
  showCountry = false,
  showCR = false,
  showStatus = true,
  showActions = false,
  syncLabel,
}) {
  const { productsList, loading } = useDashboard()

  const rows = useMemo(
    () =>
      productsList.slice(0, limit).map((product, i) => ({
        ...product,
        country: COUNTRIES[i % COUNTRIES.length],
        cr: `${(12 + (i * 3) % 18)}%`,
        status: ORDER_STATUSES[i % ORDER_STATUSES.length],
      })),
    [productsList, limit]
  )

  const colCount = 3 + (showCountry ? 1 : 0) + (showCR ? 1 : 0) + (showStatus ? 1 : 0)

  return (
    <div className="dashboard-card p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="card-title">{title}</h3>
        <div className="flex items-center gap-2">
          {syncLabel && <span className="hidden text-xs text-[#98a2b3] sm:inline">{syncLabel}</span>}
          {showActions && (
            <>
              <button type="button" className="btn-secondary px-3 py-1.5 text-xs">Filter</button>
              <Link to="/products" className="btn-ghost">See all</Link>
            </>
          )}
        </div>
      </div>
      <div className="table-scroll -mx-2">
        <table className="data-table min-w-[480px] px-2">
          <thead>
            <tr>
              <th>Products</th>
              <th>Category</th>
              {showCountry && <th>Country</th>}
              {showCR && <th>CR</th>}
              <th>Value</th>
              {showStatus && <th>Status</th>}
            </tr>
          </thead>
          <tbody>
            {loading && rows.length === 0 ? (
              <tr>
                <td colSpan={colCount} className="py-8 text-center text-[#98a2b3]">
                  Loading orders...
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={row.thumbnail}
                        alt={row.title}
                        className="h-9 w-9 shrink-0 rounded-lg border border-[#e8ecf3] object-cover"
                      />
                      <span className="truncate font-medium text-[#101828]">{row.title}</span>
                    </div>
                  </td>
                  <td className="capitalize">{row.category}</td>
                  {showCountry && <td>{row.country}</td>}
                  {showCR && <td>{row.cr}</td>}
                  <td className="font-semibold text-[#101828]">${row.price?.toFixed?.(2) ?? row.price}</td>
                  {showStatus && (
                    <td>
                      <span className={getBadgeClass(row.status)}>{row.status}</span>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
