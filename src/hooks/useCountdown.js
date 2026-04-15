import { useState, useEffect, useCallback } from 'react'

const EVENT_DATE = new Date('2026-05-01T16:30:00+05:30').getTime()

export function useCountdown(customDateStr = null) {
  const targetDate = customDateStr ? new Date(customDateStr).getTime() : EVENT_DATE

  const calculateTimeLeft = useCallback(() => {
    const now = Date.now()
    const diff = targetDate - now

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0, urgency: 'live' }
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    let urgency = 'calm'
    if (days < 7) urgency = 'urgent'
    else if (days < 30) urgency = 'soon'

    return { days, hours, minutes, seconds, total: diff, urgency }
  }, [targetDate])

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  useEffect(() => {
    setTimeLeft(calculateTimeLeft())
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [calculateTimeLeft])

  return timeLeft
}
