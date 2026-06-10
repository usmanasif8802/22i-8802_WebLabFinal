import { useMemo, useState } from 'react'
import { useDashboard } from '../context/DashboardContext'
import PageHeader from '../components/layout/PageHeader'
import ChartBox from '../components/ChartBox'
import MonthlyTargetGauge from '../components/MonthlyTargetGauge'
import CustomersDemographic from '../components/CustomersDemographic'
import RecentOrdersTable from '../components/RecentOrdersTable'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from 'recharts'
import { TrendingUp, Users, ShoppingBag, Info } from 'lucide-react'

const deviceData = [
  { name: 'Desktop', value: 55, color: '#465fff' },
  { name: 'Mobile', value: 30, color: '#12b76a' },
  { name: 'Tablet', value: 15, color: '#f79009' },
]

const monthlySales = [
  { month: 'Jan', sales: 120 }, { month: 'Feb', sales: 180 }, { month: 'Mar', sales: 150 },
  { month: 'Apr', sales: 200 }, { month: 'May', sales: 170 }, { month: 'Jun', sales: 220 },
  { month: 'Jul', sales: 190 }, { month: 'Aug', sales: 250 }, { month: 'Sep', sales: 210 },
  { month: 'Oct', sales: 280 }, { month: 'Nov', sales: 240 }, { month: 'Dec', sales: 300 },
]

const statsData = [
  { month: 'Jan', overview: 120, sales: 80, revenue: 100 },
  { month: 'Feb', overview: 150, sales: 100, revenue: 130 },
  { month: 'Mar', overview: 130, sales: 90, revenue: 110 },
  { month: 'Apr', overview: 170, sales: 120, revenue: 150 },
  { month: 'May', overview: 160, sales: 110, revenue: 140 },
  { month: 'Jun', overview: 190, sales: 140, revenue: 170 },
  { month: 'Jul', overview: 180, sales: 130, revenue: 160 },
  { month: 'Aug', overview: 210, sales: 160, revenue: 190 },
  { month: 'Sep', overview: 200, sales: 150, revenue: 180 },
  { month: 'Oct', overview: 230, sales: 180, revenue: 210 },
  { month: 'Nov', overview: 220, sales: 170, revenue: 200 },
  { month: 'Dec', overview: 250, sales: 200, revenue: 230 },
]

const STATS_TABS = ['Overview', 'Sales', 'Revenue']

export default function Ecommerce() {
  const { timeRange, productsList } = useDashboard()
  const [statsTab, setStatsTab] = useState('Overview')

  const categoryPerformance = useMemo(() => {
    const map = {}
    productsList.forEach((p) => {
      const cat = p.category || 'Other'
      if (!map[cat]) map[cat] = { category: cat, totalValue: 0, totalStock: 0 }
      map[cat].totalValue += p.price * (p.stock || 1)
      map[cat].totalStock += p.stock || 0
    })
    return Object.values(map).sort((a, b) => b.totalValue - a.totalValue)
  }, [productsList])

  const showSevenDayBanner = timeRange === '7 days'

  const statsKey = statsTab.toLowerCase()

  return (
    <div className="page-content space-y-5">
      <PageHeader
        title="E-commerce"
        subtitle="E-commerce insights and performance metrics"
        breadcrumb="Home › E-commerce"
      />

      {showSevenDayBanner && (
        <div className="alert-banner">
          <Info size={18} className="shrink-0 text-[#026aa2]" />
          <p>Displaying insights optimized for the last 7 days.</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12 [&>*]:min-w-0">
        <div className="dashboard-card kpi-card md:col-span-1 xl:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="kpi-label">Customers</p>
              <p className="kpi-value">3,782</p>
              <p className="kpi-change kpi-change--up flex items-center gap-1">
                <TrendingUp size={13} /> 11.01%
              </p>
            </div>
            <div className="stat-icon" style={{ '--icon-bg': '#ecf3ff', '--icon-color': '#465fff' }}>
              <Users size={18} />
            </div>
          </div>
        </div>
        <div className="dashboard-card kpi-card md:col-span-1 xl:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="kpi-label">Orders</p>
              <p className="kpi-value">5,359</p>
              <p className="kpi-change kpi-change--up flex items-center gap-1">
                <TrendingUp size={13} /> 9.05%
              </p>
            </div>
            <div className="stat-icon" style={{ '--icon-bg': '#ecfdf3', '--icon-color': '#12b76a' }}>
              <ShoppingBag size={18} />
            </div>
          </div>
        </div>
        <div className="dashboard-card chart-card p-6 md:col-span-2 xl:col-span-5">
          <h3 className="card-title mb-5">Monthly Sales</h3>
          <ChartBox height={200}>
            <BarChart data={monthlySales} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} width={32} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="sales" fill="#344054" radius={[4, 4, 0, 0]} maxBarSize={22} />
            </BarChart>
          </ChartBox>
        </div>
        <div className="md:col-span-2 xl:col-span-3">
          <MonthlyTargetGauge />
        </div>
      </div>

      {/* Sessions by Device — required doughnut/pie chart */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 [&>*]:min-w-0">
        <div className="dashboard-card chart-card p-6">
          <h3 className="card-title mb-5">Sessions by Device</h3>
          <ChartBox height={220}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
                stroke="none"
              >
                {deviceData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ChartBox>
        </div>

        <div className="dashboard-card p-6">
          <h3 className="card-title">Category Performance</h3>
          <p className="card-subtitle mb-5">Categories ranked by total value and stock from global productsList</p>
          {categoryPerformance.length === 0 ? (
            <p className="py-6 text-center text-slate-400">No product data available</p>
          ) : (
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Total Value</th>
                    <th>Total Stock</th>
                    <th>Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryPerformance.map((cat) => {
                    const maxVal = categoryPerformance[0]?.totalValue || 1
                    const pct = Math.round((cat.totalValue / maxVal) * 100)
                    return (
                      <tr key={cat.category}>
                        <td className="capitalize font-medium text-[#101828]">{cat.category}</td>
                        <td>${cat.totalValue.toLocaleString()}</td>
                        <td>{cat.totalStock}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="progress-track w-24">
                              <div className="progress-fill" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-xs text-[#667085]">{pct}%</span>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Statistics with tab toggles */}
      <div className="dashboard-card chart-card p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="card-title">Statistics</h3>
            <p className="card-subtitle">Target you&apos;ve set for each month</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="pill-tabs">
              {STATS_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatsTab(tab)}
                  className={`pill-tab ${statsTab === tab ? 'pill-tab--active' : ''}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="rounded-lg border border-[#e8ecf3] bg-[#f9fafb] px-3 py-1.5 text-xs font-medium text-[#667085]">
              Active range: {timeRange}
            </span>
          </div>
        </div>
        <ChartBox height={280}>
          <AreaChart data={statsData} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ecf3" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#667085' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#667085' }} width={36} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e8ecf3', boxShadow: '0 4px 12px rgba(16,24,40,0.08)' }} />
            <Area
              type="monotone"
              dataKey={statsKey}
              stroke="#465fff"
              fill="#ecf3ff"
              fillOpacity={0.9}
              strokeWidth={2}
            />
          </AreaChart>
        </ChartBox>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 [&>*]:min-w-0">
        <CustomersDemographic />
        <RecentOrdersTable limit={5} showStatus showActions syncLabel="From global productsList" />
      </div>
    </div>
  )
}
