import { useEffect, useState } from 'react'
import { Cat } from '../components/Cat'
import { GiftBox } from '../components/GiftBox'
import { Cake } from '../components/Cake'
import { PixelArt, SPARKLE, HEART, STAR } from '../components/PixelArt'
import { audio } from '../game/audio'

type Phase = 'closed' | 'shaking' | 'open'

export function GiftScreen({
  opened,
  revealed,
  onOpen,
  onRevealed,
}: {
  opened: boolean
  revealed: boolean
  onOpen: () => void
  onRevealed: () => void
}) {
  const [phase, setPhase] = useState<Phase>(opened ? 'shaking' : 'closed')

  useEffect(() => {
    if (!opened) return
    setPhase('shaking')
    audio.open()
    const t1 = window.setTimeout(() => setPhase('open'), 620)
    const t2 = window.setTimeout(() => onRevealed(), 1900)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [opened, onRevealed])

  return (
    <div className="screen-stage gift">
      <div className="gift-head">
        <h2 className="px gift-question">WHAT&apos;S INSIDE?</h2>
        <p className="vt gift-hint">
          {phase === 'closed'
            ? 'Tap the gift to open it!'
            : phase === 'shaking'
              ? 'Ohh... something is moving...'
              : 'A tiny surprise, just for you!'}
        </p>
      </div>

      <div className="gift-stage">
        <div className={`gift-cake ${phase === 'open' ? 'is-revealed' : ''}`}>
          <Cake size={122} lit={phase === 'open'} />
        </div>

        <GiftBox
          size={152}
          open={phase === 'open'}
          shaking={phase === 'shaking'}
          onOpen={opened ? undefined : onOpen}
          disabled={opened}
        />

        <div className={`gift-rays ${phase === 'open' ? 'is-on' : ''}`} aria-hidden="true">
          <span className="ray r1">
            <PixelArt sprite={SPARKLE} size={16} />
          </span>
          <span className="ray r2">
            <PixelArt sprite={HEART} size={14} />
          </span>
          <span className="ray r3">
            <PixelArt sprite={STAR} size={16} />
          </span>
          <span className="ray r4">
            <PixelArt sprite={SPARKLE} size={12} />
          </span>
        </div>

        {phase === 'open' && (
          <div className="gift-reveal-cat" aria-hidden="true">
            <Cat state="excited" size={50} />
          </div>
        )}
      </div>

      <div className="gift-bottom">
        {phase === 'open' ? (
          <div className="gift-reveal-text">
            <span className="vt surprise">SURPRISE!</span>
            <span className="px happy-birthday">HAPPY BIRTHDAY!</span>
            {revealed && (
              <span className="press vt blink">PRESS START</span>
            )}
          </div>
        ) : (
          <div className="gift-cat">
            <Cat state={opened ? 'excited' : 'curious'} size={60} />
          </div>
        )}
      </div>
    </div>
  )
}
