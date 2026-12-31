import { profile } from '../data/portfolioData.js'
import ArrowIcon from './ArrowIcon.jsx'
import './Footer.css'

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <h2 className="footer__label">{'// got a role? a project? a question?'}</h2>

        <a className="footer__cta" href={`mailto:${profile.email}`}>
          Write me <ArrowIcon />
        </a>

        <div className="footer__links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.resume} download>
            Resume
          </a>
          <span>
            © {year} {profile.firstName} {profile.lastName}
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
