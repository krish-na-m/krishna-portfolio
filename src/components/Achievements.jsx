import { achievements } from '../data/portfolioData.js'
import CountUp from './CountUp.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Achievements.css'

function Achievements() {
  return (
    <section className="achievements section" id="achievements">
      <div className="container">
        <SectionHeader number="05" title="Achievements" note="the numbers" />

        {achievements.map((item) => (
          <Reveal key={item.title}>
            <div className="stat-row">
              <div>
                <h3 className="stat-row__title">{item.title}</h3>
                <p className="stat-row__detail">{item.detail}</p>
              </div>
              <p className="stat-row__value">
                {item.prefix && <small>{item.prefix} </small>}
                {typeof item.value === 'number' ? <CountUp end={item.value} /> : item.value}
                {item.suffix}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Achievements
