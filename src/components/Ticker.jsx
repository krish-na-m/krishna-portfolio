import { tickerItems } from '../data/portfolioData.js'
import './Ticker.css'

function Ticker() {
  // Four identical groups sit side by side. CSS moves the strip left by exactly
  // one group, then restarts, so the loop looks endless.
  const groups = [0, 1, 2, 3]

  return (
    // Decorative: the same skills are listed properly further down the page
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {groups.map((group) => (
          <div className="ticker__group" key={group}>
            {tickerItems.map((item) => (
              <span className="ticker__item" key={item}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Ticker
