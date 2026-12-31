import { profile } from '../data/portfolioData.js'
import ArrowIcon from './ArrowIcon.jsx'
import './Hero.css'

function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero__meta">
        <span>{profile.role}</span>
        <span>{profile.college}</span>
        <span>{profile.location}</span>
      </div>

      <h1 className="hero__name">
        <span>{profile.firstName}</span>{' '}
        <span className="hero__last-name">{profile.lastName}</span>
      </h1>

      <div className="hero__badge" aria-hidden="true">
        {profile.badge}
      </div>

      <div className="hero__card">
        {/* Shows the photo if there is one, otherwise a small code snippet */}
        {profile.photo ? (
          <img
            className="hero__photo"
            src={profile.photo}
            alt={`Portrait of ${profile.firstName} ${profile.lastName}`}
          />
        ) : (
          <pre className="hero__code" aria-hidden="true">
            {`const krishna = {
  role: "developer",
  builds: "AI apps",
}`}
          </pre>
        )}
        <p className="hero__tagline">{profile.tagline}</p>
      </div>

      <div className="hero__actions">
        <a className="button button--primary" href="#work">
          View my work <ArrowIcon />
        </a>
        <a className="button" href={profile.resume} download>
          Download resume
        </a>
      </div>
    </section>
  )
}

export default Hero
