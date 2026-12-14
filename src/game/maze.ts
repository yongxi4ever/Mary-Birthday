export type Dir = 'up' | 'down' | 'left' | 'right'
export type Pos = { r: number; c: number }
export type ItemKind = 'gift' | 'star' | 'book'

export type MazeItem = Pos & { kind: ItemKind; id: string }

export type ParsedMaze = {
  grid: string[][]
  start: Pos
  goal: Pos
  items: MazeItem[]
}

export const ROWS = 11
export const COLS = 11

// 1 = gift, 2 = star, 3 = book. All three sit on the unique start -> goal
// path of this perfect maze, so reaching the goal always collects them all.
export const MAZE_LAYOUT: string[] = [
  '###########',
  '#S..#.....#',
  '###.###.###',
  '#.#..1#...#',
  '#.###.#.#.#',
  '#.....#.#.#',
  '#.#######.#',
  '#2..#.....#',
  '###.###.#.#',
  '#......3#G#',
  '###########',
]

export const DIR_VEC: Record<Dir, Pos> = {
  up: { r: -1, c: 0 },
  down: { r: 1, c: 0 },
  left: { r: 0, c: -1 },
  right: { r: 0, c: 1 },
}

export const ITEM_ORDER: ItemKind[] = ['gift', 'star', 'book']

export const ITEM_INFO: Record<
  ItemKind,
  { name: string; title: string; message: string }
> = {
  gift: {
    name: 'Gift',
    title: 'GIFT',
    message: 'Little surprises are waiting for you!',
  },
  star: {
    name: 'Star',
    title: 'STAR',
    message: 'May your dreams shine bright!',
  },
  book: {
    name: 'Book',
    title: 'BOOK',
    message: 'Keep growing and discovering!',
  },
}

const KIND_BY_CHAR: Record<string, ItemKind> = {
  '1': 'gift',
  '2': 'star',
  '3': 'book',
}

export function idOf(pos: Pos): string {
  return `${pos.r}-${pos.c}`
}

export function parseMaze(layout: string[] = MAZE_LAYOUT): ParsedMaze {
  const grid = layout.map((row) => row.split(''))
  const start: Pos = { r: 1, c: 1 }
  const goal: Pos = { r: 1, c: 1 }
  const items: MazeItem[] = []

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const ch = grid[r][c]
      if (ch === 'S') {
        start.r = r
        start.c = c
        grid[r][c] = '.'
      } else if (ch === 'G') {
        goal.r = r
        goal.c = c
        grid[r][c] = '.'
      } else if (KIND_BY_CHAR[ch]) {
        items.push({ r, c, kind: KIND_BY_CHAR[ch], id: idOf({ r, c }) })
        grid[r][c] = '.'
      }
    }
  }

  return { grid, start, goal, items }
}

export function isWall(grid: string[][], r: number, c: number): boolean {
  if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length) return true
  return grid[r][c] === '#'
}

export function isGoal(pos: Pos, goal: Pos): boolean {
  return pos.r === goal.r && pos.c === goal.c
}

export function itemAt(items: MazeItem[], pos: Pos): MazeItem | undefined {
  return items.find((it) => it.r === pos.r && it.c === pos.c)
}
