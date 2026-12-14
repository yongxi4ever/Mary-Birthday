import { Cat } from '../components/Cat'
import { PixelArt, HEART, SPARKLE, STAR } from '../components/PixelArt'

export function ClearScreen() {
  return (
    <div className="screen-stage clear">
      <div className="clear-confetti" aria-hidden="true">
        {[
          { l: '10%', t: '16%', s: 14, d: '0s', c: HEART },
          { l: '82%', t: '12%', s: 16, d: '0.6s', c: STAR },
          { l: '18%', t: '70%', s: 12, d: '1.1s', c: STAR },
          { l: '86%', t: '64%', s: 14, d: '0.3s', c: HEART },
          { l: '50%', t: '8%', s: 12, d: '1.5s', c: SPARKLE },
          { l: '70%', t: '80%', s: 12, d: '0.8s', c: SPARKLE },
        ].map((p, i) => (
          <span
            key={i}
            className="float-px"
            style={{ left: p.l, top: p.t, animationDelay: p.d }}
          >
            <PixelArt sprite={p.c} size={p.s} />
          </span>
        ))}
      </div>

      <h2 className="px clear-title">YOU MADE IT!</h2>
      <p className="vt clear-sub">
        A special birthday gift is waiting for you...
      </p>

      <div className="clear-cat">
        <span className="clear-cat-spark" aria-hidden="true">
          <PixelArt sprite={SPARKLE} size={18} />
        </span>
        <Cat state="happy" size={126} />
      </div>

      <div className="press vt blink">PRESS START</div>
    </div>
  )
}
