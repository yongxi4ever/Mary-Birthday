import { useEffect, useState } from 'react'
import { Cat } from '../components/Cat'
import { Cake } from '../components/Cake'
import { PixelArt, SPARKLE, STAR } from '../components/PixelArt'

export function WishScreen({
  wish,
  onSave,
  onBlow,
}: {
  wish: string | null
  onSave: (text: string) => void
  onBlow: () => void
}) {
  const [editing, setEditing] = useState(!wish)
  const [draft, setDraft] = useState(wish ?? '')

  useEffect(() => {
    if (wish != null) setDraft(wish)
  }, [wish])

  const saved = (wish ?? '').trim().length > 0

  const save = () => {
    const text = draft.trim()
    if (!text) return
    onSave(text)
    setEditing(false)
  }

  return (
    <div className="screen-stage wish">
      <div className="wish-head">
        <h2 className="px wish-title">CLOSE YOUR EYES</h2>
        <h2 className="px wish-title wish-title--accent">
          &amp; MAKE A WISH
          <span className="wish-spark" aria-hidden="true">
            <PixelArt sprite={SPARKLE} size={12} />
          </span>
        </h2>
      </div>

      <div className="wish-hero">
        <Cake size={76} lit />
        <div className="wish-cat">
          <Cat state={saved && !editing ? 'happy' : 'curious'} size={48} />
        </div>
      </div>

      {!saved || editing ? (
        <div className="wish-form">
          <textarea
            id="wish-input"
            className="vt wish-input"
            placeholder="Write down your little wish..."
            value={draft}
            maxLength={160}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="write down your little wish"
          />
          <button
            type="button"
            className="pixel-btn wish-save"
            onClick={save}
            disabled={!draft.trim()}
          >
            SAVE MY WISH
          </button>
          <p className="wish-note vt">
            Saved in this browser only · no account needed.
          </p>
        </div>
      ) : (
        <div className="wish-card-wrap">
          <div className="wish-card">
            <div className="wish-card-head px">
              MY LITTLE WISH
              <span aria-hidden="true"> ✦</span>
            </div>
            <div className="wish-card-sub vt">A wish for my new year...</div>
            <div className="wish-card-text vt">{wish}</div>
            <div className="wish-card-foot vt">
              May all the little things I wish for come true.
            </div>
          </div>

          <button
            type="button"
            className="pixel-btn pixel-btn--ghost wish-edit"
            onClick={() => setEditing(true)}
          >
            EDIT WISH
          </button>

          <div className="wish-cta">
            <div className="wish-cta-text vt">
              <PixelArt sprite={STAR} size={12} />
              MAKE YOUR WISH COME TRUE!
            </div>
            <button type="button" className="pixel-btn wish-blow" onClick={onBlow}>
              BLOW OUT THE CANDLES
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
