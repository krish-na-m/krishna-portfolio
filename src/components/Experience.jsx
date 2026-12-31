import { experience } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Experience.css'

function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionHeader number="03" title="Experience" note="research" />

      {experience.map((job) => (
        <Reveal key={job.organization}>
          <article className="job">
            <p className="job__period">{job.period}</p>
            <div>
              <h3 className="job__role">{job.role}</h3>
              <p className="job__organization">{job.organization}</p>
              <ul className="job__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  )
}

export default Experience
