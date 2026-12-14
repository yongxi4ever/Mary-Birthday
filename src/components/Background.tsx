import { PixelArt, BG_SPARKLE, type Sprite } from './PixelArt'

const CLOUD: Sprite = {
  palette: { w: '#ffffff', s: '#e9defb' },
  art: [
    '....ww......',
    '..wwwwww....',
    '.wwwwwwwww..',
    'wwwwwwwwwwww',
    'swwwwwwwwwws',
    '............',
  ],
}

const STARS = [
  { x: '8%', y: '14%', s: 20, d: '0s' },
  { x: '88%', y: '10%', s: 14, d: '1.1s' },
  { x: '16%', y: '68%', s: 16, d: '0.6s' },
  { x: '80%', y: '72%', s: 22, d: '1.6s' },
  { x: '50%', y: '6%', s: 12, d: '2.1s' },
  { x: '92%', y: '42%', s: 12, d: '0.3s' },
  { x: '4%', y: '44%', s: 14, d: '1.4s' },
  { x: '65%', y: '88%', s: 12, d: '0.9s' },
]

const CLOUDS = [
  { top: '12%', left: '-4%', size: 130, dur: '38s', delay: '0s', opacity: 0.85 },
  { top: '60%', left: '72%', size: 170, dur: '46s', delay: '-12s', opacity: 0.7 },
  { top: '30%', left: '78%', size: 100, dur: '52s', delay: '-24s', opacity: 0.55 },
  { top: '78%', left: '6%', size: 120, dur: '42s', delay: '-8s', opacity: 0.6 },
]

export function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-blob bg-blob-a" />
      <div className="bg-blob bg-blob-b" />
      <div className="bg-blob bg-blob-c" />

      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="cloud"
          style={{
            top: c.top,
            left: c.left,
            opacity: c.opacity,
            animationDuration: c.dur,
            animationDelay: c.delay,
          }}
        >
          <PixelArt sprite={CLOUD} size={c.size} className="cloud-art" />
        </div>
      ))}

      {STARS.map((s, i) => (
        <div
          key={i}
          className="bg-star"
          style={{ left: s.x, top: s.y, animationDelay: s.d }}
        >
          <PixelArt sprite={BG_SPARKLE} size={s.s} />
        </div>
      ))}

      <div className="bg-floor" />
    </div>
  )
}
