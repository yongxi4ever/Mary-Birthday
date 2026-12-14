import type { CSSProperties } from 'react'

export type Sprite = {
  art: string[]
  palette: Record<string, string>
}

export const STAR: Sprite = {
  palette: { y: '#ffd98a', Y: '#fff6d6', g: '#f2b85c' },
  art: [
    '...y...',
    '..yYy..',
    '..yYy..',
    'yyyYyyy',
    '.yyYyy.',
    '..y.y..',
    '.y...y.',
  ],
}

export const GIFT: Sprite = {
  palette: { p: '#ff9ec2', P: '#e879a6', r: '#fff0a8', R: '#f0d47a' },
  art: [
    '..r..r..',
    '.rrrrrr.',
    '..rrrr..',
    'pppppppp',
    'ppprrppp',
    'ppprrppp',
    'ppprrppp',
    'PPPPPPPP',
  ],
}

export const BOOK: Sprite = {
  palette: { o: '#3a2a52', b: '#8fd3ff', B: '#5aa9e0', c: '#fff0a8' },
  art: [
    'oooooooo',
    'oBbbbbbo',
    'oBbbbcco',
    'oBbbbbbo',
    'oBbbbbbo',
    'oBbbbcco',
    'oBbbbbbo',
    'oooooooo',
  ],
}

export const FLOWER: Sprite = {
  palette: { p: '#ffb3d1', P: '#ff8fb0', y: '#fff0a8', g: '#8fd6b0' },
  art: [
    '.p.p.',
    'pyyyp',
    '.pyp.',
    '..g..',
    '.ggg.',
  ],
}

export const FLOWER_2: Sprite = {
  palette: { p: '#c9b6f0', P: '#a98fe0', y: '#fff0a8', g: '#8fd6b0' },
  art: [
    '.p.p.',
    'pyyyp',
    '.pyp.',
    '..g..',
    '.ggg.',
  ],
}

export const HEART: Sprite = {
  palette: { h: '#ff9ec2', H: '#e879a6' },
  art: [
    '.h.h.',
    'hhhhh',
    'hhhhh',
    '.hhh.',
    '..h..',
  ],
}

export const SPARKLE: Sprite = {
  palette: { y: '#ffd98a', Y: '#fff6d6' },
  art: [
    '..y..',
    '..y..',
    'yyYyy',
    '..y..',
    '..y..',
  ],
}

export const FLAME: Sprite = {
  palette: { r: '#ff8a4c', o: '#ffb060', y: '#ffd98a', w: '#fff6e0' },
  art: [
    '..r..',
    '.ror.',
    '.ryr.',
    'roywr',
    'rywyo',
    '.ryr.',
    '..r..',
  ],
}

// pastel sparkle used only on the page background (outside the LCD)
export const BG_SPARKLE: Sprite = {
  palette: { y: '#ffd98a', Y: '#fff6d6' },
  art: [
    '..y..',
    '..y..',
    'yyYyy',
    '..y..',
    '..y..',
  ],
}

export function PixelArt({
  sprite,
  size = 32,
  className,
  style,
  title,
}: {
  sprite: Sprite
  size?: number
  className?: string
  style?: CSSProperties
  title?: string
}) {
  const h = sprite.art.length
  const w = Math.max(...sprite.art.map((row) => row.length))
  const rects: JSX.Element[] = []
  for (let y = 0; y < h; y++) {
    const row = sprite.art[y]
    for (let x = 0; x < row.length; x++) {
      const color = sprite.palette[row[x]]
      if (!color) continue
      rects.push(
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />,
      )
    }
  }
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={(size * h) / w}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {rects}
    </svg>
  )
}

export const ITEM_SPRITES = {
  gift: GIFT,
  star: STAR,
  book: BOOK,
} as const
