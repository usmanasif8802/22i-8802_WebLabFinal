const countries = [
  { name: 'USA', flag: '🇺🇸', customers: '2,379', pct: 79 },
  { name: 'France', flag: '🇫🇷', customers: '589', pct: 23 },
]

export default function CustomersDemographic() {
  return (
    <div className="dashboard-card p-6">
      <h3 className="card-title">Customers Demographic</h3>
      <p className="card-subtitle">Number of customer based on country</p>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex min-h-[148px] items-center justify-center rounded-xl border border-[#e8ecf3] bg-[#f9fafb] p-4">
          <svg viewBox="0 0 360 180" className="h-full w-full max-h-[120px]" aria-hidden>
            <ellipse cx="180" cy="90" rx="160" ry="70" fill="#465fff" opacity="0.08" />
            <circle cx="95" cy="78" r="9" fill="#465fff" />
            <circle cx="175" cy="62" r="7" fill="#465fff" opacity="0.65" />
            <circle cx="245" cy="88" r="8" fill="#465fff" opacity="0.8" />
            <circle cx="130" cy="105" r="5" fill="#8098f9" />
            <circle cx="210" cy="98" r="6" fill="#8098f9" opacity="0.75" />
          </svg>
        </div>
        <div className="space-y-5">
          {countries.map((c) => (
            <div key={c.name}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-medium text-[#101828]">
                  <span>{c.flag}</span>
                  {c.name}
                </span>
                <span className="text-[#667085]">{c.customers}</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
