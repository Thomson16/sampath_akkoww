import { useState, useEffect } from 'react'

export function useCountdown() {
  const getTarget = () => {
    const now = new Date()
    let target = new Date(now.getFullYear(), 6, 5, 0, 0, 0) // July 5
    if (now >= target) target = new Date(now.getFullYear() + 1, 6, 5, 0, 0, 0)
    return target
  }

  const calc = () => {
    const diff = getTarget() - new Date()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true }
    return {
      days:      Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours:     Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes:   Math.floor((diff / (1000 * 60)) % 60),
      seconds:   Math.floor((diff / 1000) % 60),
      isBirthday: false,
    }
  }

  const [time, setTime] = useState(calc)

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
  }, [])

  return time
}
