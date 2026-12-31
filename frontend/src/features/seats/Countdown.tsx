import { useEffect, useState } from 'react'

export default function Countdown({ until, onEnd }: { until: string; onEnd: () => void }) {
  const [now, setNow] = useState(Date.now())
  const left = Math.max(0, Math.floor((Date.parse(until) - now) / 1000))
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => { if (left === 0) onEnd() }, [left, onEnd])
  return <b className="font-display text-3xl">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</b>
}
