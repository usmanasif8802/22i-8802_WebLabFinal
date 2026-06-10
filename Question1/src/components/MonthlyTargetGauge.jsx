import ChartBox from './ChartBox'
import { RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts'
import { MoreHorizontal } from 'lucide-react'

const gaugeData = [{ name: 'target', value: 75.55, fill: '#465fff' }]

export default function MonthlyTargetGauge() {
  return (
    <div className="dashboard-card flex h-full flex-col p-6">
      <div className="mb-1 flex items-center justify-between">
        <h3 className="card-title">Monthly Target</h3>
        <button type="button" className="rounded-lg p-1 text-[#98a2b3] hover:bg-[#f4f7fb]" aria-label="More options">
          <MoreHorizontal size={18} />
        </button>
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center py-2">
        <ChartBox height={140}>
          <RadialBarChart
            cx="50%"
            cy="100%"
            innerRadius="62%"
            outerRadius="100%"
            barSize={12}
            data={gaugeData}
            startAngle={180}
            endAngle={0}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar background={{ fill: '#f2f4f7' }} dataKey="value" cornerRadius={6} />
          </RadialBarChart>
        </ChartBox>
        <div className="-mt-6 text-center">
          <p className="text-[1.75rem] font-bold tracking-tight text-[#101828]">75.55%</p>
          <p className="text-xs text-[#667085]">Used</p>
        </div>
      </div>
      <p className="mt-1 text-center text-xs leading-relaxed text-[#667085]">
        You earn $3,287 today — higher than last month.
      </p>
      <div className="card-divider mt-5 grid grid-cols-3 gap-2 pt-4 text-center text-xs">
        <div>
          <p className="font-semibold text-[#101828]">$20K</p>
          <p className="text-[#12b76a]">Target</p>
        </div>
        <div>
          <p className="font-semibold text-[#101828]">$20K</p>
          <p className="text-[#12b76a]">Revenue</p>
        </div>
        <div>
          <p className="font-semibold text-[#101828]">$3.2K</p>
          <p className="text-[#12b76a]">Today</p>
        </div>
      </div>
    </div>
  )
}
