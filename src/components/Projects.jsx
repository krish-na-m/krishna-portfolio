import { useRef, useState } from 'react'
import { projects } from '../data/portfolioData.js'
import ProjectCard from './ProjectCard.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Projects.css'

function Projects() {
  const listRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const lastIndex = projects.length - 1

  // Turn "how far have we scrolled?" (0 to 1) into "which card is it?"
  function handleScroll() {
    const list = listRef.current
    const maxScroll = list.scrollWidth - list.clientWidth
    if (maxScroll <= 0) return // every card already fits
    setActiveIndex(Math.round((list.scrollLeft / maxScroll) * lastIndex))
  }

  function scrollToCard(index) {
    const list = listRef.current
    const maxScroll = list.scrollWidth - list.clientWidth
    list.scrollTo({ left: (index / lastIndex) * maxScroll })
  }

  // On a wide screen two cards fit side by side, so the dots aren't needed
  const dotsClass = projects.length > 2 ? 'dots' : 'dots dots--mobile-only'

  return (
    <section className="section container" id="work">
      <SectionHeader number="02" title="Selected work" note="things I have built" />

      <div
        className="project-list"
        ref={listRef}
        onScroll={handleScroll}
        tabIndex={0}
        role="region"
        aria-label="Projects, scroll sideways for more"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} number={index + 1} />
        ))}
      </div>

      <div className={dotsClass}>
        {projects.map((project, index) => (
          <button
            type="button"
            key={project.title}
            className={index === activeIndex ? 'dot dot--active' : 'dot'}
            aria-label={`Show ${project.title}`}
            onClick={() => scrollToCard(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
