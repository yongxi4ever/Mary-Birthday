import { Cat } from '../components/Cat'
import { PixelArt, GIFT, STAR, BOOK, SPARKLE, HEART } from '../components/PixelArt'

function MiniDpad() {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 9 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="3" y="1" width="3" height="7" fill="#37304a" />
      <rect x="1" y="3" width="7" height="3" fill="#37304a" />
      <rect x="3" y="3" width="3" height="3" fill="#d2c9a4" />
    </svg>
  )
}

export function IntroScreen() {
  return (
    <div className="screen-stage intro">
      <h2 className="px stage-heading">HOW TO PLAY</h2>

      <div className="intro-list">
        <div className="intro-row">
          <span className="intro-icon">
            <MiniDpad />
          </span>
          <span className="vt intro-text">Use the arrow buttons to move.</span>
        </div>

        <div className="intro-row">
          <span className="intro-icon intro-trio">
            <PixelArt sprite={GIFT} size={15} />
            <PixelArt sprite={STAR} size={15} />
            <PixelArt sprite={BOOK} size={15} />
          </span>
          <span className="vt intro-text">
            Collect little treasures along the way.
          </span>
        </div>

        <div className="intro-row">
          <span className="intro-icon intro-trio">
            <PixelArt sprite={SPARKLE} size={14} />
            <PixelArt sprite={HEART} size={14} />
          </span>
          <span className="vt intro-text">
            Find your way to the birthday surprise!
          </span>
        </div>
      </div>

      <div className="intro-cat">
        <Cat state="curious" size={76} />
      </div>

      <div className="press vt blink">PRESS START</div>
    </div>
  )
}
