import { education } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Education.css'

function Education() {
  return (
    <section className="section container" id="education">
      <SectionHeader number="04" title="Education" note="latest first" />

      <Reveal>
        <ol className="education-list">
          {education.map((item) => (
            <li className="education-item" key={item.title}>
              <div className="education-item__circle">
                <span className="education-item__result">{item.result}</span>
                <span className="education-item__label">{item.resultLabel}</span>
              </div>
              <h3 className="education-item__title">{item.title}</h3>
              {item.place && <p>{item.place}</p>}
              {item.period && <p>{item.period}</p>}
              {item.note && <p>{item.note}</p>}
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}

export default Education
