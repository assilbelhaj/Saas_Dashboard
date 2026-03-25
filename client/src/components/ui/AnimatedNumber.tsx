import { useEffect, useMemo, useState } from 'react'

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

export function AnimatedNumber({
  value,
  format,
  durationMs = 900,
}: {
  value: number
  durationMs?: number
  format?: (n: number) => string
}) {
  const [current, setCurrent] = useState(0)

  const fmt = useMemo(() => format ?? ((n: number) => n.toLocaleString()), [format])

  useEffect(() => {
    const start = performance.now()
    const from = 0
    const to = value

    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = easeOutCubic(t)
      setCurrent(from + (to - from) * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, durationMs])

  return <span>{fmt(current)}</span>
}

