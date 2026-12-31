import { useEffect, useRef, useState } from 'react'

// Tells a component when it has scrolled into view.
// Usage: const [ref, isInView] = useInView()  then  <div ref={ref}>
function useInView() {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect() // only needed once
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(ref.current)

    // Cleanup: stop watching if the component is removed
    return () => observer.disconnect()
  }, [])

  return [ref, isInView]
}

export default useInView
