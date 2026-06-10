const TIME_RANGES = ['12 months', '30 days', '7 days', '24 hours']

export default function TimeRangeSelector({ value, onChange }) {
  return (
    <div className="pill-tabs">
      {TIME_RANGES.map((range) => (
        <button
          key={range}
          type="button"
          onClick={() => onChange(range)}
          className={`pill-tab pill-tab--brand ${value === range ? 'pill-tab--active' : ''}`}
        >
          {range}
        </button>
      ))}
    </div>
  )
}

export { TIME_RANGES }
