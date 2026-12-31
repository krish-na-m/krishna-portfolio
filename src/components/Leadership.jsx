import { leadership } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Leadership.css'

function Leadership() {
  return (
    <section className="section container" id="leadership">
      <SectionHeader number="06" title="Leadership" note="beyond code" />

      <Reveal>
        <div className="leadership-grid">
          {leadership.map((item) => (
            <article className="leadership-card" key={item.title}>
              <h3 className="leadership-card__title">{item.title}</h3>
              <p className="leadership-card__place">{item.place}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export default Leadership
