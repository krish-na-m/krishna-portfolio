import { useEffect, useState } from 'react'

// Returns the id of the section currently in the middle of the screen,
// so the navbar can highlight the matching link.
function useActiveSection(links) {
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id
          if (entry.isIntersecting) {
            setActiveId(id)
          } else {
            // Clear it only if this section was the active one
            setActiveId((current) => (current === id ? null : current))
          }
        })
      },
      // Shrinks the "viewport" to a thin line across the middle of the screen
      { rootMargin: '-50% 0px -50% 0px' },
    )

    links.forEach((link) => {
      const section = document.getElementById(link.id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [links])

  return activeId
}

export default useActiveSection
