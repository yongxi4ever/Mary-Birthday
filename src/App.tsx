import { useCallback, useEffect, useRef, useState } from 'react'
import { Background } from './components/Background'
import { Console } from './components/Console'
import { BootScreen } from './screens/BootScreen'
import { IntroScreen } from './screens/IntroScreen'
import { MazeScreen } from './screens/MazeScreen'
import { ClearScreen } from './screens/ClearScreen'
import { GiftScreen } from './screens/GiftScreen'
import { WishScreen } from './screens/WishScreen'
import { CelebrateScreen } from './screens/CelebrateScreen'
import type { Dir } from './game/maze'
import { audio } from './game/audio'
import { BIRTHDAY_NAME } from './config'

type Stage = 'boot' | 'intro' | 'maze' | 'clear' | 'gift' | 'wish' | 'celebrate'

const CONSOLE_W = 430
const CONSOLE_H = 740
const WISH_KEY = 'mary-birthday-wish-v1'
const LEGACY_WISH_KEY = 'birthday-quest-wish-v1'

// Deployment starts from a clean slate: drop any wish saved by older builds.
try {
  window.localStorage.removeItem(LEGACY_WISH_KEY)
} catch {
  /* storage may be unavailable */
}

const STAGES: Stage[] = [
  'boot',
  'intro',
  'maze',
  'clear',
  'gift',
  'wish',
  'celebrate',
]

const DEV_PARAMS = import.meta.env.DEV
  ? new URLSearchParams(window.location.search)
  : null

function devFlag(name: string): boolean {
  return DEV_PARAMS?.get(name) === '1'
}

function devStage(): Stage | null {
  const s = DEV_PARAMS?.get('stage') as Stage | undefined
  return s && STAGES.includes(s) ? s : null
}

function loadWish(): string | null {
  try {
    const v = window.localStorage.getItem(WISH_KEY)
    return v && v.trim() ? v : null
  } catch {
    return null
  }
}

function calcScale(): number {
  const forced = DEV_PARAMS?.get('scale')
  if (forced && !Number.isNaN(parseFloat(forced))) {
    return parseFloat(forced)
  }
  const vw = window.innerWidth
  const vh = window.innerHeight
  const s = Math.min((vw - 24) / CONSOLE_W, (vh - 24) / CONSOLE_H, 1.18)
  return Math.max(0.42, s)
}

function useConsoleScale() {
  const [scale, setScale] = useState(calcScale)
  useEffect(() => {
    const calc = () => setScale(calcScale())
    calc()
    window.addEventListener('resize', calc)
    window.addEventListener('orientationchange', calc)
    return () => {
      window.removeEventListener('resize', calc)
      window.removeEventListener('orientationchange', calc)
    }
  }, [])
  return scale
}

export default function App() {
  const [stage, setStage] = useState<Stage>(() => devStage() ?? 'boot')
  const [runId, setRunId] = useState(0)
  const [giftOpened, setGiftOpened] = useState(() => devFlag('open'))
  const [giftRevealed, setGiftRevealed] = useState(() => devFlag('reveal'))
  const [wish, setWish] = useState<string | null>(
    () => DEV_PARAMS?.get('wish') ?? loadWish(),
  )
  const [thanksView, setThanksView] = useState(() => devFlag('thanks'))
  const [musicOn, setMusicOn] = useState(false)

  const scale = useConsoleScale()
  const moveRef = useRef<((d: Dir) => void) | null>(null)

  const setMove = useCallback((fn: ((d: Dir) => void) | null) => {
    moveRef.current = fn
  }, [])

  const reset = useCallback(() => {
    setStage('boot')
    setGiftOpened(false)
    setGiftRevealed(false)
    setThanksView(false)
    setRunId((id) => id + 1)
  }, [])

  const handleStart = useCallback(() => {
    audio.ensure()
    audio.click()
    switch (stage) {
      case 'boot':
        setStage('intro')
        break
      case 'intro':
        setStage('maze')
        break
      case 'clear':
        setStage('gift')
        break
      case 'gift':
        if (!giftOpened) setGiftOpened(true)
        else if (giftRevealed) setStage('wish')
        break
      case 'wish':
        if (wish) setStage('celebrate')
        break
      case 'celebrate':
        if (!thanksView) {
          audio.celebrate()
          setThanksView(true)
        } else {
          reset()
        }
        break
      case 'maze':
        break
    }
  }, [stage, giftOpened, giftRevealed, wish, thanksView, reset])

  const handleSelect = useCallback(() => {
    audio.click()
    reset()
  }, [reset])

  const handleDir = useCallback((d: Dir) => {
    moveRef.current?.(d)
  }, [])

  const toggleMusic = useCallback(() => {
    audio.ensure()
    const on = audio.toggleMusic()
    setMusicOn(on)
    audio.click()
  }, [])

  const onComplete = useCallback(() => setStage('clear'), [])
  const onOpenGift = useCallback(() => setGiftOpened(true), [])
  const onRevealed = useCallback(() => setGiftRevealed(true), [])
  const onSaveWish = useCallback((text: string) => {
    setWish(text)
    try {
      window.localStorage.setItem(WISH_KEY, text)
    } catch {
      /* storage may be unavailable */
    }
    audio.wish()
  }, [])
  const onBlow = useCallback(() => setStage('celebrate'), [])
  const onCelebrate = useCallback(() => setThanksView(true), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null
      const typing =
        el &&
        (el.tagName === 'TEXTAREA' ||
          el.tagName === 'INPUT' ||
          el.isContentEditable)
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        if (typing) return
        e.preventDefault()
        const map: Record<string, Dir> = {
          ArrowUp: 'up',
          ArrowDown: 'down',
          ArrowLeft: 'left',
          ArrowRight: 'right',
        }
        handleDir(map[e.key])
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (typing) return
        e.preventDefault()
        handleStart()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleDir, handleStart])

  let screen
  let stageLabel = 'TITLE'
  switch (stage) {
    case 'boot':
      screen = <BootScreen />
      stageLabel = `${BIRTHDAY_NAME.toUpperCase()}'S BDAY`
      break
    case 'intro':
      screen = <IntroScreen />
      stageLabel = 'HOW TO'
      break
    case 'maze':
      screen = (
        <MazeScreen key={`maze-${runId}`} onComplete={onComplete} setMove={setMove} />
      )
      stageLabel = 'MAZE'
      break
    case 'clear':
      screen = <ClearScreen />
      stageLabel = 'CLEAR!'
      break
    case 'gift':
      screen = (
        <GiftScreen
          opened={giftOpened}
          revealed={giftRevealed}
          onOpen={onOpenGift}
          onRevealed={onRevealed}
        />
      )
      stageLabel = 'GIFT'
      break
    case 'wish':
      screen = <WishScreen wish={wish} onSave={onSaveWish} onBlow={onBlow} />
      stageLabel = 'WISH'
      break
    case 'celebrate':
      screen = (
        <CelebrateScreen
          key={`celebrate-${runId}`}
          thanksView={thanksView}
          wish={wish}
          onCelebrate={onCelebrate}
          onReplay={reset}
        />
      )
      stageLabel = thanksView ? 'FIN' : 'PARTY'
      break
  }

  return (
    <div className="app">
      <Background />
      <div
        className="console-fit"
        style={{ width: CONSOLE_W * scale, height: CONSOLE_H * scale }}
      >
        <div
          className="console-scale"
          style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
        >
          <Console
            onStart={handleStart}
            onSelect={handleSelect}
            onDir={handleDir}
            dpadActive={stage === 'maze'}
            musicOn={musicOn}
            onToggleMusic={toggleMusic}
            stageLabel={stageLabel}
            screenKey={stage}
          >
            {screen}
          </Console>
        </div>
      </div>
    </div>
  )
}
