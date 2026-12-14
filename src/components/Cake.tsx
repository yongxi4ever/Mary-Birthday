import { PixelArt, FLAME } from './PixelArt'

const BASE_W = 140
const BASE_H = 150

const SPRINKLES_TOP = [
  { x: 36, y: 62, c: '#ff9ec2' },
  { x: 62, y: 58, c: '#9be8c9' },
  { x: 88, y: 64, c: '#c9b6f0' },
  { x: 48, y: 80, c: '#ffd98a' },
  { x: 78, y: 82, c: '#ff8fb0' },
  { x: 100, y: 74, c: '#9be8c9' },
]

const SPRINKLES_BOTTOM = [
  { x: 30, y: 104, c: '#ffd98a' },
  { x: 52, y: 114, c: '#9be8c9' },
  { x: 76, y: 106, c: '#c9b6f0' },
  { x: 98, y: 118, c: '#ff9ec2' },
  { x: 40, y: 122, c: '#ff8fb0' },
  { x: 90, y: 100, c: '#ffd98a' },
  { x: 64, y: 124, c: '#9be8c9' },
]

const CANDLES = [
  { left: 47, delay: '0s' },
  { left: 66, delay: '0.18s' },
  { left: 85, delay: '0.36s' },
]

export function Cake({
  size = 140,
  lit = true,
  smoking = false,
  className = '',
}: {
  size?: number
  lit?: boolean
  smoking?: boolean
  className?: string
}) {
  const scale = size / BASE_W
  return (
    <div
      className={`cake ${className}`}
      style={{ width: size, height: size * (BASE_H / BASE_W) }}
      aria-hidden="true"
    >
      <div
        className={`cake-scale ${lit ? 'is-lit' : ''}`}
        style={{ transform: `scale(${scale})` }}
      >
        <div className="cake-glow" />

        <div className="cake-plate" />

        <div className="cake-tier cake-tier--bottom">
          <div className="cake-frosting frosting--bottom">
            <i className="drip d1" />
            <i className="drip d2" />
            <i className="drip d3" />
            <i className="drip d4" />
          </div>
          {SPRINKLES_BOTTOM.map((s, i) => (
            <i
              key={i}
              className="sprinkle"
              style={{ left: s.x - 17, top: s.y - 88, background: s.c }}
            />
          ))}
        </div>

        <div className="cake-tier cake-tier--top">
          <div className="cake-frosting frosting--top">
            <i className="drip d1" />
            <i className="drip d2" />
            <i className="drip d3" />
          </div>
          {SPRINKLES_TOP.map((s, i) => (
            <i
              key={i}
              className="sprinkle"
              style={{ left: s.x - 28, top: s.y - 54, background: s.c }}
            />
          ))}
        </div>

        {CANDLES.map((c, i) => (
          <div key={i} className="candle" style={{ left: c.left }}>
            <span className="candle-body" />
            <span className="candle-wick" />
            {lit ? (
              <span className="flame-wrap" style={{ animationDelay: c.delay }}>
                <PixelArt sprite={FLAME} size={13} className="flame" />
              </span>
            ) : (
              smoking && (
                <span className="smoke" style={{ animationDelay: c.delay }}>
                  <i />
                  <i />
                </span>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
