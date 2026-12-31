import { useEffect, useState } from 'react'
import useInView from '../hooks/useInView.js'

const DURATION = 1200 // milliseconds

// Counts from 0 to "end" the first time it is scrolled into view.
function CountUp({ end }) {
  const [ref, isInView] = useInView()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isInView) return

    // People who turn off animations get the final number straight away
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduceMotion ? 0 : DURATION
    const startTime = performance.now()
    let frameId

    function update() {
      const elapsed = performance.now() - startTime
      const progress = duration === 0 ? 1 : Math.min(elapsed / duration, 1)
      setValue(Math.round(progress * end))
      if (progress < 1) frameId = requestAnimationFrame(update)
    }

    frameId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, end])

  return (
    <span ref={ref}>
      {/* Screen readers get the real number, not every step of the count */}
      <span aria-hidden="true">{value}</span>
      <span className="sr-only">{end}</span>
    </span>
  )
}

export default CountUp
