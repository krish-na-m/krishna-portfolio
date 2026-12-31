import { skillGroups } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Skills.css'

function Skills() {
  return (
    <section className="section container" id="skills">
      <SectionHeader number="01" title="What I work with" note="languages & tools" />

      {skillGroups.map((group, index) => (
        <Reveal key={group.title}>
          <div className="skill-row">
            <span className="skill-row__number" aria-hidden="true">
              0{index + 1}
            </span>
            <div>
              <h3 className="skill-row__title">{group.title}</h3>
              <p className="skill-row__description">{group.description}</p>
            </div>
            <ul className="skill-row__tags">
              {group.skills.map((skill) => (
                <li className="tag" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </section>
  )
}

export default Skills
