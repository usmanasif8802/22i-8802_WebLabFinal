import { useMemo } from 'react'
import { useDashboard } from '../context/DashboardContext'
import PageHeader from '../components/layout/PageHeader'
import TimeRangeSelector from '../components/TimeRangeSelector'
import ChartBox from '../components/ChartBox'
import CustomersDemographic from '../components/CustomersDemographic'
import RecentOrdersTable from '../components/RecentOrdersTable'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

const kpiData = [
  { label: 'Unique Visitors', value: '24.7K', change: '+20%', positive: true },
  { label: 'Total Pageviews', value: '55.9K', change: '+14%', positive: true },
  { label: 'Bounce Rate', value: '54%', change: '-2.5%', positive: false },
  { label: 'Visit Duration', value: '2m 56s', change: '+7%', positive: true },
]

const topChannels = [
  { source: 'Google', visitors: '4.7K' },
  { source: 'Facebook', visitors: '3.4K' },
  { source: 'Threads', visitors: '2.9K' },
  { source: 'Instagram', visitors: '1.5K' },
]

const topPages = [
  { source: 'tailadmin.com', pageviews: '4.7K' },
  { source: 'preview.tailadmin.com', pageviews: '3.4K' },
  { source: 'docs.tailadmin.com', pageviews: '2.9K' },
  { source: 'tailadmin.com/components', pageviews: '1.5K' },
]

const acquisitionData = [
  { month: 'Jan', direct: 40, referral: 24, organic: 30, social: 20 },
  { month: 'Feb', direct: 50, referral: 30, organic: 35, social: 25 },
  { month: 'Mar', direct: 45, referral: 28, organic: 32, social: 22 },
  { month: 'Apr', direct: 55, referral: 35, organic: 40, social: 28 },
  { month: 'May', direct: 60, referral: 38, organic: 42, social: 30 },
  { month: 'Jun', direct: 58, referral: 36, organic: 38, social: 28 },
  { month: 'Jul', direct: 65, referral: 40, organic: 45, social: 32 },
  { month: 'Aug', direct: 70, referral: 42, organic: 48, social: 35 },
]

const deviceData = [
  { name: 'Desktop', value: 55, color: '#3b82f6' },
  { name: 'Mobile', value: 30, color: '#10b981' },
  { name: 'Tablet', value: 15, color: '#f59e0b' },
]

const LEGEND_LABELS = {
  direct: 'Direct',
  referral: 'Referral',
  organic: 'Organic Search',
  social: 'Social',
}

function buildChartData(range) {
  const counts = { '12 months': 12, '30 days': 30, '7 days': 7, '24 hours': 24 }
  const count = counts[range] || 30
  const seed = range.length
  return Array.from({ length: count }, (_, i) => ({
    day: i + 1,
    visitors: Math.floor(((i + seed) * 17) % 180 + 90),
  }))
}

export default function Analytics() {
  const { timeRange, setTimeRange } = useDashboard()

  const chartData = useMemo(() => buildChartData(timeRange), [timeRange])
  const activeUsersData = useMemo(
    () => Array.from({ length: 20 }, (_, i) => ({ t: i, v: Math.floor(((i + 3) * 13) % 80 + 20) })),
    []
  )

  return (
    <div className="page-content space-y-5">
      <PageHeader
        title="Analytics"
        subtitle="Dashboard overview and visitor analytics"
        breadcrumb="Home › Analytics"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
        {kpiData.map((kpi) => (
          <div key={kpi.label} className="dashboard-card kpi-card">
            <p className="kpi-label">{kpi.label}</p>
            <p className="kpi-value">{kpi.value}</p>
            <p className={`kpi-change ${kpi.positive ? 'kpi-change--up' : 'kpi-change--down'}`}>
              {kpi.change} vs last month
            </p>
          </div>
        ))}
      </div>

      <div className="dashboard-card chart-card p-6">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <h2 className="card-title">Analytics</h2>
            <p className="card-subtitle">Visitor analytics of last {timeRange}</p>
          </div>
          <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
        </div>
        <ChartBox height={300}>
          <BarChart data={chartData} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} width={36} />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <Bar dataKey="visitors" fill="url(#barGradient)" radius={[6, 6, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ChartBox>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 [&>*]:min-w-0">
        <div className="dashboard-card flex flex-col p-6">
          <h3 className="card-title">Top Channels</h3>
          <table className="data-table mt-4 flex-1">
            <thead>
              <tr>
                <th>Source</th>
                <th>Visitors</th>
              </tr>
            </thead>
            <tbody>
              {topChannels.map((row, i) => (
                <tr key={i}>
                  <td>{row.source}</td>
                  <td className="font-medium text-[#101828]">{row.visitors}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" className="btn-ghost mt-4 self-start px-0">
            Channels Report →
          </button>
        </div>

        <div className="dashboard-card flex flex-col p-6">
          <h3 className="card-title">Top Pages</h3>
          <table className="data-table mt-4 flex-1">
            <thead>
              <tr>
                <th>Source</th>
                <th>Pageviews</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((row, i) => (
                <tr key={i}>
                  <td>{row.source}</td>
                  <td className="font-medium text-[#101828]">{row.pageviews}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" className="btn-ghost mt-4 self-start px-0">
            Channels Report →
          </button>
        </div>

        <div className="dashboard-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#12b76a] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#12b76a]" />
            </span>
            <span className="text-sm font-semibold text-[#101828]">396 Live Visitors</span>
          </div>
          <ChartBox height={100}>
            <AreaChart data={activeUsersData} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
              <defs>
                <linearGradient id="liveGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke="#6366f1" fill="url(#liveGradient)" strokeWidth={2} />
            </AreaChart>
          </ChartBox>
          <div className="card-divider mt-4 grid grid-cols-3 gap-2 pt-4 text-center text-xs">
            <div><p className="font-semibold text-[#101828]">224</p><p className="text-[#667085]">Avg. Daily</p></div>
            <div><p className="font-semibold text-[#101828]">1.4K</p><p className="text-[#667085]">Avg. Weekly</p></div>
            <div><p className="font-semibold text-[#101828]">22.1K</p><p className="text-[#667085]">Avg. Monthly</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 [&>*]:min-w-0">
        <div className="dashboard-card chart-card p-6">
          <h3 className="card-title mb-5">Acquisition Channels</h3>
          <ChartBox height={250}>
            <BarChart data={acquisitionData} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} width={36} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} formatter={(v) => LEGEND_LABELS[v] || v} />
              <Bar dataKey="direct" stackId="a" fill="#6366f1" />
              <Bar dataKey="referral" stackId="a" fill="#10b981" />
              <Bar dataKey="organic" stackId="a" fill="#f59e0b" />
              <Bar dataKey="social" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartBox>
        </div>

        <div className="dashboard-card chart-card p-6">
          <h3 className="card-title mb-5">Sessions By Device</h3>
          <ChartBox height={250}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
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
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 [&>*]:min-w-0">
        <CustomersDemographic />
        <RecentOrdersTable
          limit={7}
          showCountry
          showCR
          showStatus={false}
          syncLabel="Synced from global productsList"
        />
      </div>
    </div>
  )
}
