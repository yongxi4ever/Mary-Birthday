import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import type { Dir } from '../game/maze'
import { PixelArt, HEART, type Sprite } from './PixelArt'
import { BIRTHDAY_NAME } from '../config'

const ARROW: Sprite = {
  palette: { a: 'var(--lcd-paper)' },
  art: [
    '.......',
    '...a...',
    '..aaa..',
    '.aaaaa.',
    'aaaaaaa',
    '.......',
    '.......',
  ],
}

const DIRS: Dir[] = ['up', 'left', 'right', 'down']

function Dpad({
  onDir,
  active,
}: {
  onDir: (d: Dir) => void
  active: boolean
}) {
  const [pressed, setPressed] = useState<Dir | null>(null)
  const holdTimer = useRef<number | null>(null)
  const repeatTimer = useRef<number | null>(null)
  const activeRef = useRef(active)
  activeRef.current = active

  const clearTimers = () => {
    if (holdTimer.current != null) {
      window.clearTimeout(holdTimer.current)
      holdTimer.current = null
    }
    if (repeatTimer.current != null) {
      window.clearInterval(repeatTimer.current)
      repeatTimer.current = null
    }
  }

  useEffect(() => () => clearTimers(), [])

  const start = (d: Dir) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.preventDefault()
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* ignore */
    }
    setPressed(d)
    if (!activeRef.current) return
    onDir(d)
    clearTimers()
    holdTimer.current = window.setTimeout(() => {
      repeatTimer.current = window.setInterval(() => {
        if (activeRef.current) onDir(d)
      }, 145)
    }, 300)
  }

  const stop = () => {
    clearTimers()
    setPressed(null)
  }

  return (
    <div className="dpad">
      {DIRS.map((d) => (
        <button
          key={d}
          type="button"
          className={`dpad-btn dpad-${d} ${pressed === d ? 'is-pressed' : ''}`}
          aria-label={`move ${d}`}
          onPointerDown={start(d)}
          onPointerUp={stop}
          onPointerLeave={stop}
          onPointerCancel={stop}
          onContextMenu={(e) => e.preventDefault()}
        >
          <span className={`arrow-wrap arrow-${d}`}>
            <PixelArt sprite={ARROW} size={18} />
          </span>
        </button>
      ))}
      <div className="dpad-center" aria-hidden="true" />
    </div>
  )
}

function StatusBar({
  musicOn,
  label,
}: {
  musicOn: boolean
  label: string
}) {
  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-hearts">
        <PixelArt sprite={HEART} size={8} />
        <PixelArt sprite={HEART} size={8} />
        <PixelArt sprite={HEART} size={8} />
      </span>
      <span className="status-title">{label}</span>
      <span className="status-right">
        {musicOn && <span className="status-note">♪</span>}
        <span className="battery">
          <i />
        </span>
      </span>
    </div>
  )
}

export function Console({
  children,
  onStart,
  onSelect,
  onDir,
  dpadActive,
  musicOn,
  onToggleMusic,
  stageLabel,
  screenKey,
}: {
  children: ReactNode
  onStart: () => void
  onSelect: () => void
  onDir: (d: Dir) => void
  dpadActive: boolean
  musicOn: boolean
  onToggleMusic: () => void
  stageLabel: string
  screenKey: string
}) {
  return (
    <div className="gbp">
      <i className="screw screw-bl" aria-hidden="true" />
      <i className="screw screw-br" aria-hidden="true" />

      <div className="gbp-top">
        <div className="gbp-brand">
          <span className="gbp-logo">
            PIXEL<span className="gbp-logo-accent">PET</span>
          </span>
          <span className="gbp-sub">POCKET · BQ-01</span>
        </div>
        <div className="gbp-power">
          <span className="power-dot" aria-hidden="true" />
          <span className="power-text">POWER</span>
        </div>
      </div>

      <div className="gbp-screen">
        <div className="bezel-outer">
          <div className="bezel-inner">
            <div className="lcd">
              <div className="screen" data-stage={screenKey}>
                <StatusBar musicOn={musicOn} label={stageLabel} />
                <div className="screen-content">{children}</div>
              </div>
              <div className="lcd-grid" aria-hidden="true" />
              <div className="lcd-sheen" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="bezel-caption">
          <span>DOT MATRIX · PIXEL SOUND</span>
          <span className="bezel-caption-brand">STEREO</span>
        </div>
      </div>

      <div className="gbp-controls">
        <div className="dpad-zone">
          <Dpad onDir={onDir} active={dpadActive} />
          <span className="etch">+ MOVE</span>
        </div>

        <div className="ab-zone">
          <div className="ab-area">
            <button
              type="button"
              className="ab ab-b"
              onClick={onToggleMusic}
              aria-label="B button, toggle background music"
              aria-pressed={musicOn}
            >
              B
            </button>
            <button
              type="button"
              className="ab ab-a"
              onClick={onStart}
              aria-label="A button, confirm"
            >
              A
            </button>
          </div>
          <span className="etch">B ♪ &nbsp; A OK</span>
        </div>
      </div>

      <div className="gbp-ss">
        <div className="ss-item">
          <button
            type="button"
            className="ss ss-select"
            onClick={onSelect}
            aria-label="Select, restart the game"
          >
            <span className="ss-grip" aria-hidden="true" />
          </button>
          <span className="ss-label">SELECT</span>
        </div>
        <div className="ss-item">
          <button
            type="button"
            className="ss ss-start"
            onClick={onStart}
            aria-label="Start"
          >
            <span className="ss-grip" aria-hidden="true" />
          </button>
          <span className="ss-label">START</span>
        </div>
      </div>

      <div className="gbp-foot">
        <span className="gbp-etch-name">
          MADE FOR {BIRTHDAY_NAME.toUpperCase()}
        </span>
        <div className="speaker" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className="phones" aria-hidden="true">
          <span className="phones-hole" />
          <span className="phones-label">PHONES</span>
        </div>
      </div>
    </div>
  )
}
