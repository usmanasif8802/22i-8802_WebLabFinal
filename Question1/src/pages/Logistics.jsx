import { useState, useMemo } from 'react'
import { useDashboard } from '../context/DashboardContext'
import PageHeader from '../components/layout/PageHeader'
import ChartBox from '../components/ChartBox'
import { shipments, deliveryStats } from '../data/logisticsData'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { Package, Truck, AlertTriangle, SlidersHorizontal, Phone, MessageCircle, TrendingUp } from 'lucide-react'

const STATUS_TABS = ['All', 'Delivered', 'In Transit', 'Pending', 'Processing', 'Delayed']
const CARRIERS = ['All', 'DHL Express', 'FedEx', 'UPS']
const ITEMS_PER_PAGE = 5

function getStatusStyle(status) {
  switch (status) {
    case 'Delivered': return 'badge badge--success'
    case 'In Transit': return 'badge badge--info'
    case 'Delayed': return 'badge badge--danger'
    case 'Pending': return 'badge badge--warning'
    case 'Processing': return 'badge badge--purple'
    default: return 'badge badge--neutral'
  }
}

export default function Logistics() {
  const { logisticFilters, updateLogisticFilter, filterDelayedShipments } = useDashboard()
  const [currentPage, setCurrentPage] = useState(1)

  const delayedCount = shipments.filter((s) => s.status === 'Delayed').length
  const inTransitCount = shipments.filter((s) => s.status === 'In Transit').length

  const filtered = useMemo(() => {
    return shipments.filter((s) => {
      const statusMatch = logisticFilters.status === 'All' || s.status === logisticFilters.status
      const carrierMatch = logisticFilters.carrier === 'All' || s.carrier === logisticFilters.carrier
      return statusMatch && carrierMatch
    })
  }, [logisticFilters.status, logisticFilters.carrier])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const handleTabChange = (tab) => {
    updateLogisticFilter('status', tab)
    setCurrentPage(1)
  }

  const handleCarrierChange = (carrier) => {
    updateLogisticFilter('carrier', carrier)
    setCurrentPage(1)
  }

  const handleDelayedClick = () => {
    filterDelayedShipments()
    setCurrentPage(1)
  }

  return (
    <div className="page-content space-y-5">
      <PageHeader
        title="Logistics"
        subtitle="Track shipments and delivery activities"
        breadcrumb="Home › Logistics"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 [&>*]:min-w-0">
        <div className="dashboard-card kpi-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="kpi-label">Total Orders</p>
              <p className="kpi-value">12,384</p>
              <p className="kpi-change kpi-change--up">+20%</p>
            </div>
            <div className="stat-icon" style={{ '--icon-bg': '#ecf3ff', '--icon-color': '#465fff' }}>
              <Package size={20} />
            </div>
          </div>
        </div>
        <div className="dashboard-card kpi-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="kpi-label">Orders in Transit</p>
              <p className="kpi-value">{inTransitCount}</p>
              <p className="kpi-change kpi-change--up">+20%</p>
            </div>
            <div className="stat-icon" style={{ '--icon-bg': '#ecfdf3', '--icon-color': '#12b76a' }}>
              <Truck size={20} />
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDelayedClick}
          className={`dashboard-card kpi-card text-left transition-colors ${
            logisticFilters.status === 'Delayed' ? 'border-[#fecdca] bg-[#fef3f2]' : ''
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="kpi-label">Delayed Shipments</p>
              <p className="kpi-value text-[#b42318]">{delayedCount}</p>
              <p className="mt-1 text-xs text-[#f04438]">Click to filter delayed packages</p>
            </div>
            <div className="stat-icon" style={{ '--icon-bg': '#fef3f2', '--icon-color': '#f04438' }}>
              <AlertTriangle size={20} />
            </div>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 [&>*]:min-w-0">
        <div className="dashboard-card chart-card p-5 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-gray-900">Delivery Statistics</h3>
              <p className="text-sm text-gray-500">Total number of deliveries 70.5K</p>
            </div>
            <select className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-600">
              <option>Monthly</option>
              <option>Weekly</option>
            </select>
          </div>
          <ChartBox height={250}>
            <BarChart data={deliveryStats} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} width={36} unit="%" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="shipment" fill="#6366f1" radius={[4, 4, 0, 0]} name="Shipment" maxBarSize={24} />
              <Bar dataKey="delivery" fill="#a5b4fc" radius={[4, 4, 0, 0]} name="Delivery" maxBarSize={24} />
            </BarChart>
          </ChartBox>
        </div>

        <div className="dashboard-card p-5">
          <h3 className="mb-2 font-semibold text-slate-900">Tracking Delivery</h3>
          <p className="mb-4 text-sm text-slate-500">Last viewed delivery history</p>
          <div className="mb-4 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-slate-100">
            <div className="flex h-24 items-center justify-center">
              <svg viewBox="0 0 200 80" className="h-16 w-full text-indigo-400" aria-hidden>
                <path d="M20 50 Q60 20 100 40 T180 35" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="100" cy="40" r="8" fill="#6366f1" />
                <circle cx="100" cy="40" r="14" fill="#6366f1" opacity="0.2" />
              </svg>
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="text-xs text-slate-500">Tracking ID</p>
              <p className="font-medium text-slate-800">#28745-72809bjk</p>
              <span className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600">
                In Transit
              </span>
            </div>
            <div className="space-y-2 text-sm">
              {[
                { date: '12 Apr 2028', status: 'Picked up', time: '12:54', done: true },
                { date: '12 Apr 2028', status: 'In Transit', time: '12:56', done: true },
                { date: '13 Apr 2028', status: 'Delivered', time: '', done: false },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${step.done ? 'bg-indigo-600' : 'bg-slate-300'}`} />
                  <div>
                    <p className="font-medium text-slate-800">{step.status}</p>
                    <p className="text-xs text-slate-500">{step.date}{step.time && ` | ${step.time}`}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/40?img=33" alt="Courier" className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium text-slate-800">David Walthen</p>
                  <p className="text-xs text-slate-500">Courier</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Message">
                  <MessageCircle size={16} />
                </button>
                <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Call">
                  <Phone size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 [&>*]:min-w-0">
        <div className="dashboard-card p-5">
          <h3 className="font-semibold text-slate-900">Total revenue earned</h3>
          <p className="mt-1 text-2xl font-bold text-slate-900">$23,445,700</p>
          <p className="mt-1 text-sm text-slate-500">Shipped quantities: <span className="font-medium text-slate-800">9,258</span></p>
          <div className="mt-4 flex items-end gap-1">
            {[40, 55, 45, 70, 60, 80, 65].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-indigo-200" style={{ height: `${h}px` }} />
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1 text-xs font-medium text-emerald-600">
            <TrendingUp size={14} /> +12.5% vs last month
          </p>
        </div>
        <div className="dashboard-card flex items-center justify-between gap-4 p-5">
          <div>
            <h3 className="font-semibold text-slate-900">Delivery Vehicles</h3>
            <p className="mt-1 text-3xl font-bold text-slate-900">29</p>
            <p className="mt-1 text-sm text-slate-500">On the road</p>
            <p className="mt-2 text-xs font-semibold text-emerald-600">+3.85%</p>
          </div>
          <div className="flex h-24 w-32 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 text-4xl">
            🚛
          </div>
        </div>
      </div>

      <div className="dashboard-card overflow-hidden">
        <div className="border-b border-slate-100 p-5">
          <h3 className="font-semibold text-slate-900">Delivery Activities</h3>
          <p className="text-sm text-slate-500">Track your recent shipping activities</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
          <div className="pill-tabs max-w-full flex-wrap">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabChange(tab)}
                className={`pill-tab pill-tab--brand ${logisticFilters.status === tab ? 'pill-tab--active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <select
              value={logisticFilters.carrier}
              onChange={(e) => handleCarrierChange(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-600"
            >
              {CARRIERS.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Carriers' : c}</option>
              ))}
            </select>
            <button type="button" className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50">
              <SlidersHorizontal size={14} />
              Filter
            </button>
          </div>
        </div>

        <div className="table-scroll">
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50 text-left text-gray-500">
                <th className="px-5 py-3"><input type="checkbox" className="rounded border-gray-300" /></th>
                <th className="px-5 py-3 font-medium">Order ID</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Carrier</th>
                <th className="px-5 py-3 font-medium">Arrival Time</th>
                <th className="px-5 py-3 font-medium">Route</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-5 py-10 text-center text-gray-400">
                    No shipments found for this filter
                  </td>
                </tr>
              ) : (
                paginated.map((shipment) => (
                  <tr key={shipment.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-3"><input type="checkbox" className="rounded border-gray-300" /></td>
                    <td className="px-5 py-3 font-medium text-gray-800">{shipment.id}</td>
                    <td className="px-5 py-3 text-gray-600">{shipment.category}</td>
                    <td className="px-5 py-3 text-gray-600">{shipment.company}</td>
                    <td className="px-5 py-3 text-gray-600">{shipment.carrier}</td>
                    <td className="px-5 py-3 text-gray-500">{shipment.arrivalTime}</td>
                    <td className="px-5 py-3 text-gray-600">{shipment.route}</td>
                    <td className="px-5 py-3 font-medium text-gray-800">${shipment.price.toFixed(2)}</td>
                    <td className="px-5 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(shipment.status)}`}>
                        {shipment.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 px-5 py-3">
          <p className="text-sm text-gray-500">
            Showing {filtered.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1} to{' '}
            {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex max-w-full flex-wrap items-center justify-end gap-1 overflow-x-auto">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm disabled:opacity-40">‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} type="button" onClick={() => setCurrentPage(page)} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${currentPage === page ? 'bg-[#465fff] text-white' : 'border border-[#e8ecf3] text-[#667085] hover:bg-[#f9fafb]'}`}>{page}</button>
            ))}
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm disabled:opacity-40">›</button>
          </div>
        </div>
      </div>
    </div>
  )
}
