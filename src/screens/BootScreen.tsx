import { Cat } from '../components/Cat'
import { PixelArt, HEART, SPARKLE, STAR } from '../components/PixelArt'
import { BIRTHDAY_NAME } from '../config'

export function BootScreen() {
  return (
    <div className="screen-stage boot">
      <div className="boot-deco" aria-hidden="true">
        <span className="deco d1">
          <PixelArt sprite={HEART} size={16} />
        </span>
        <span className="deco d2">
          <PixelArt sprite={SPARKLE} size={18} />
        </span>
        <span className="deco d3">
          <PixelArt sprite={STAR} size={14} />
        </span>
        <span className="deco d4">
          <PixelArt sprite={HEART} size={12} />
        </span>
        <span className="deco d5">
          <PixelArt sprite={SPARKLE} size={12} />
        </span>
      </div>

      <div className="boot-title-wrap">
        <h1 className="px boot-title boot-title--accent">
          {BIRTHDAY_NAME.toUpperCase()}&apos;S
        </h1>
        <h1 className="px boot-title">BIRTHDAY</h1>
      </div>

      <p className="vt boot-sub">A Little Adventure Just for You!</p>

      <div className="boot-cat">
        <span className="boot-cat-platform" aria-hidden="true" />
        <Cat state="idle" size={132} />
      </div>

      <div className="press vt blink">
        <span className="press-heart" aria-hidden="true">
          ♥
        </span>
        PRESS START TO BEGIN
      </div>
    </div>
  )
}
