import { useEffect, useRef, useState } from 'react'
import { Cat } from '../components/Cat'
import { Cake } from '../components/Cake'
import { Confetti } from '../components/Confetti'
import { audio } from '../game/audio'

type Phase = 'blow' | 'smoke' | 'party'

export function CelebrateScreen({
  thanksView,
  wish,
  onCelebrate,
  onReplay,
}: {
  thanksView: boolean
  wish: string | null
  onCelebrate: () => void
  onReplay: () => void
}) {
  const [phase, setPhase] = useState<Phase>('blow')
  const [burst, setBurst] = useState(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    audio.blow()
    timers.current.push(
      window.setTimeout(() => setPhase('smoke'), 460),
      window.setTimeout(() => {
        setPhase('party')
        setBurst((b) => b + 1)
        audio.fanfare()
      }, 1350),
    )
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t))
      timers.current = []
    }
  }, [])

  const celebrate = () => {
    if (thanksView) {
      onReplay()
      return
    }
    audio.celebrate()
    setBurst((b) => b + 1)
    onCelebrate()
  }

  const showParty = phase === 'party'

  return (
    <div className="screen-stage celebrate">
      <Confetti rain={showParty} burstKey={burst} density={1} />

      {showParty && (
        <div className="celebrate-inner">
          {thanksView ? (
            <>
              <div className="thanks-cat">
                <Cat state="excited" size={92} />
              </div>
              <h2 className="px party-title">
                THANK YOU
                <br />
                FOR PLAYING!
              </h2>
              <p className="vt thanks-sub">
                A little birthday surprise, just for you.
              </p>
              {wish && (
                <p className="vt thanks-wish" title={wish}>
                  <span aria-hidden="true">“</span>
                  {wish}
                  <span aria-hidden="true">”</span>
                </p>
              )}
              <button type="button" className="pixel-btn" onClick={onReplay}>
                REPLAY
              </button>
            </>
          ) : (
            <>
              <div className="party-hero">
                <Cake size={92} lit={false} smoking />
                <div className="party-cat">
                  <Cat state="excited" size={66} />
                </div>
              </div>
              <h2 className="px party-title">
                HAPPY
                <br />
                BIRTHDAY!
              </h2>
              <p className="vt party-sub">
                May this new chapter bring you happiness, courage, wonderful
                surprises and countless little joys.
              </p>
              <button type="button" className="pixel-btn" onClick={celebrate}>
                CELEBRATE!
              </button>
            </>
          )}
        </div>
      )}

      {!showParty && (
        <div className="blow-stage">
          <div className="blow-cake">
            <Cake size={110} lit={phase === 'blow'} smoking={phase === 'smoke'} />
          </div>
          <p className="vt blow-text blink">MAKE YOUR WISH COME TRUE...</p>
        </div>
      )}

      {!showParty && <div className="celebrate-dim" aria-hidden="true" />}
    </div>
  )
}
