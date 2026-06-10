import { useState, useEffect, useRef } from 'react'
import { ResponsiveContainer } from 'recharts'

/**
 * Reliable chart wrapper — Recharts ResponsiveContainer often renders at 0px
 * inside flex/grid layouts until the parent has a measurable width.
 */
export default function ChartBox({ height = 300, children }) {
  const ref = useRef(null)
  const [size, setSize] = useState(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const measure = () => {
      const { width } = el.getBoundingClientRect()
      if (width > 0) setSize({ width, height })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [height])

  return (
    <div ref={ref} className="w-full" style={{ height, minHeight: height }}>
      {size && (
        <ResponsiveContainer width={size.width} height={size.height}>
          {children}
        </ResponsiveContainer>
      )}
    </div>
  )
}
