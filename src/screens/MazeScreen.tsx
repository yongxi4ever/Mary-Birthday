import { useCallback, useEffect, useRef, useState } from 'react'
import { Cat } from '../components/Cat'
import {
  PixelArt,
  FLOWER,
  FLOWER_2,
  HEART,
  ITEM_SPRITES,
} from '../components/PixelArt'
import {
  parseMaze,
  isWall,
  itemAt,
  isGoal,
  DIR_VEC,
  ITEM_INFO,
  ITEM_ORDER,
  type Dir,
  type Pos,
  type MazeItem,
} from '../game/maze'
import { audio } from '../game/audio'

const CELL = 24
const { grid, start, goal, items } = parseMaze()

const FLOWERS = [
  { r: 1, c: 6, sprite: FLOWER },
  { r: 3, c: 9, sprite: FLOWER_2 },
  { r: 5, c: 7, sprite: FLOWER },
  { r: 7, c: 6, sprite: FLOWER_2 },
  { r: 9, c: 1, sprite: FLOWER },
  { r: 5, c: 3, sprite: FLOWER_2 },
]

export function MazeScreen({
  onComplete,
  setMove,
}: {
  onComplete: () => void
  setMove: (fn: ((d: Dir) => void) | null) => void
}) {
  const [pos, setPos] = useState<Pos>(start)
  const posRef = useRef<Pos>(start)
  const [collected, setCollected] = useState<Set<string>>(() => new Set())
  const collectedRef = useRef<Set<string>>(new Set())
  const solvedRef = useRef(false)
  const [solved, setSolved] = useState(false)
  const [facing, setFacing] = useState<Dir>('down')
  const [moving, setMoving] = useState(false)
  const moveTimer = useRef<number | null>(null)
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null)
  const toastTimer = useRef<number | null>(null)
  const [burst, setBurst] = useState<{ r: number; c: number; key: number } | null>(
    null,
  )

  const collect = useCallback((item: MazeItem) => {
    if (collectedRef.current.has(item.id)) return
    const next = new Set(collectedRef.current)
    next.add(item.id)
    collectedRef.current = next
    setCollected(next)
    audio.collect()
    setBurst({ r: item.r, c: item.c, key: Date.now() })
    setToast({ text: ITEM_INFO[item.kind].message, key: Date.now() })
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  const move = useCallback(
    (dir: Dir) => {
      if (solvedRef.current) return
      const v = DIR_VEC[dir]
      const cur = posRef.current
      setFacing(dir)
      const nr = cur.r + v.r
      const nc = cur.c + v.c
      if (isWall(grid, nr, nc)) {
        audio.bump()
        return
      }
      const next = { r: nr, c: nc }
      posRef.current = next
      setPos(next)
      audio.move()
      setMoving(true)
      if (moveTimer.current) window.clearTimeout(moveTimer.current)
      moveTimer.current = window.setTimeout(() => setMoving(false), 150)

      const item = itemAt(items, next)
      if (item) collect(item)

      if (isGoal(next, goal)) {
        solvedRef.current = true
        setSolved(true)
        setMoving(false)
        audio.start()
        window.setTimeout(() => onComplete(), 640)
      }
    },
    [collect, onComplete],
  )

  useEffect(() => {
    setMove(move)
    return () => setMove(null)
  }, [move, setMove])

  useEffect(
    () => () => {
      if (moveTimer.current) window.clearTimeout(moveTimer.current)
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  const cells: JSX.Element[] = []
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const wall = grid[r][c] === '#'
      const isStart = r === start.r && c === start.c
      const isGoalCell = isGoal({ r, c }, goal)
      cells.push(
        <div
          key={`${r}-${c}`}
          className={[
            'cell',
            wall ? 'cell--wall' : 'cell--floor',
            isStart ? 'cell--start' : '',
            isGoalCell ? 'cell--goal' : '',
            !wall && !isStart && !isGoalCell && (r + c) % 2 === 0
              ? 'cell--odd'
              : '',
          ]
            .filter(Boolean)
            .join(' ')}
        />,
      )
    }
  }

  return (
    <div className="screen-stage maze-stage">
      <div className="maze-hud">
        <span className="maze-title px">FIND THE BIRTHDAY GIFT!</span>
        <div className="maze-slots" aria-label="collectibles">
          {ITEM_ORDER.map((kind) => {
            const item = items.find((it) => it.kind === kind)
            const on = item ? collected.has(item.id) : false
            return (
              <span
                key={kind}
                className={`slot ${on ? 'is-on' : ''}`}
                title={ITEM_INFO[kind].name}
              >
                <PixelArt sprite={ITEM_SPRITES[kind]} size={16} />
              </span>
            )
          })}
        </div>
      </div>

      <div className="maze-area">
        <div
          className="maze"
          style={{ width: CELL * grid[0].length, height: CELL * grid.length }}
        >
          {cells}

          {FLOWERS.map((f, i) => (
            <div
              key={`f-${i}`}
              className="flower"
              style={{ left: f.c * CELL + 3, top: f.r * CELL + CELL - 13 }}
            >
              <PixelArt sprite={f.sprite} size={11} />
            </div>
          ))}

          {items.map((item) =>
            collected.has(item.id) ? null : (
              <div
                key={item.id}
                className="maze-item"
                style={{
                  left: item.c * CELL,
                  top: item.r * CELL,
                  width: CELL,
                  height: CELL,
                }}
              >
                <PixelArt sprite={ITEM_SPRITES[item.kind]} size={18} />
              </div>
            ),
          )}

          <div
            className="goal-beacon"
            style={{ left: goal.c * CELL, top: goal.r * CELL }}
          >
            <PixelArt sprite={HEART} size={16} />
          </div>

          <div
            className="cat-token"
            style={{
              transform: `translate(${pos.c * CELL}px, ${pos.r * CELL}px)`,
            }}
          >
            <Cat
              state={solved ? 'happy' : moving ? 'walk' : 'idle'}
              dir={facing}
              size={CELL - 1}
            />
          </div>

          {burst && (
            <div
              key={burst.key}
              className="cell-burst"
              style={{ left: burst.c * CELL + CELL / 2, top: burst.r * CELL + CELL / 2 }}
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <i key={i} style={{ ['--a' as string]: `${i * 45}deg` }} />
              ))}
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div className="maze-toast" key={toast.key}>
          <span className="maze-toast-dot" aria-hidden="true" />
          <span className="vt">{toast.text}</span>
        </div>
      )}
    </div>
  )
}
