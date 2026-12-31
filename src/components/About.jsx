import { about } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <p className="about__label">{'// about me'}</p>
        <Reveal>
          <h2 className="about__statement">
            {about.lines.map((line) => (
              <span className="about__line" key={line.highlight}>
                {line.text}{' '}
                <mark className={`about__highlight bg-${line.color}`}>{line.highlight}</mark>
              </span>
            ))}
          </h2>
        </Reveal>
        <p className="about__text">{about.paragraph}</p>
      </div>
    </section>
  )
}

export default About
