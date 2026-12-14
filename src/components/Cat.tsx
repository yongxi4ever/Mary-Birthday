import type { Dir } from '../game/maze'

export type CatState = 'idle' | 'walk' | 'happy' | 'curious' | 'excited'

const FUR = '#fff4e6'
const BELLY = '#ffe9d6'
const FACE = '#fffaf2'
const PINK = '#ffb3d1'
const NOSE = '#ff8fb0'
const EYE = '#3a2a52'
const MOUTH = '#6b5a8a'
const WHISKER = '#d8b7a6'
const COLLAR = '#ff9ec2'
const BELL = '#ffd98a'
const TOE = '#f0cdb8'
const GLINT = '#ffffff'

export function Cat({
  state = 'idle',
  dir = 'down',
  size = 120,
  className = '',
}: {
  state?: CatState
  dir?: Dir
  size?: number
  className?: string
}) {
  const cls = ['cat', `cat--${state}`, `dir--${dir}`, className]
    .filter(Boolean)
    .join(' ')
  return (
    <svg
      className={cls}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="7" y="29.4" width="18" height="1.4" rx="0.7" fill="rgba(24,12,40,0.28)" />
      <rect x="9.5" y="30.4" width="13" height="1" rx="0.5" fill="rgba(24,12,40,0.18)" />

      <g className="cat-jump">
        <g className="cat-tail">
          <rect x="23" y="24" width="4.4" height="3" rx="1.4" fill={FUR} />
          <rect x="26" y="20" width="3" height="5" rx="1.4" fill={FUR} />
          <rect x="24.6" y="17" width="3" height="4" rx="1.4" fill={FUR} />
          <rect x="22" y="16" width="3.6" height="2.6" rx="1.3" fill={PINK} />
        </g>

        <g className="cat-body">
          <rect x="8" y="18" width="16" height="11" rx="5" fill={FUR} />
          <rect x="11" y="20" width="10" height="8" rx="4" fill={BELLY} />
          <rect x="10" y="22.2" width="12" height="1.7" rx="0.85" fill={COLLAR} />
          <circle cx="16" cy="23.9" r="1.25" fill={BELL} />
          <g className="cat-paws">
            <g className="paw paw-left">
              <rect x="10" y="26" width="4.2" height="3.2" rx="1.5" fill={FUR} />
              <rect x="11.5" y="27" width="0.7" height="1.4" rx="0.35" fill={TOE} />
            </g>
            <g className="paw paw-right">
              <rect x="17.8" y="26" width="4.2" height="3.2" rx="1.5" fill={FUR} />
              <rect x="19.6" y="27" width="0.7" height="1.4" rx="0.35" fill={TOE} />
            </g>
          </g>
        </g>

        <g className="cat-head">
          <polygon points="8,8.6 8.6,1.6 15,6.6" fill={FUR} />
          <polygon points="24,8.6 23.4,1.6 17,6.6" fill={FUR} />
          <polygon points="10,7.6 10.5,3.6 13,6.6" fill={PINK} />
          <polygon points="22,7.6 21.5,3.6 19,6.6" fill={PINK} />
          <rect x="6" y="6" width="20" height="16" rx="6.4" fill={FUR} />
          <rect x="8" y="8" width="16" height="12" rx="4.6" fill={FACE} />
          <rect x="8.4" y="14.2" width="2.8" height="1.7" rx="0.85" fill={PINK} opacity="0.8" />
          <rect x="20.8" y="14.2" width="2.8" height="1.7" rx="0.85" fill={PINK} opacity="0.8" />
          <g className="cat-gaze">
            <g className="cat-eyes">
              <rect x="10.8" y="11.2" width="3.1" height="4.4" rx="1.5" fill={EYE} />
              <rect x="18.1" y="11.2" width="3.1" height="4.4" rx="1.5" fill={EYE} />
              <rect x="11.5" y="11.8" width="1.1" height="1.4" rx="0.5" fill={GLINT} />
              <rect x="18.8" y="11.8" width="1.1" height="1.4" rx="0.5" fill={GLINT} />
            </g>
          </g>
          <polygon points="14.9,15.2 17.1,15.2 16,16.5" fill={NOSE} />
          <path
            d="M15 16.9 L15.5 17.4 L16 16.95 L16.5 17.4 L17 16.9"
            fill="none"
            stroke={MOUTH}
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g stroke={WHISKER} strokeWidth="0.5" strokeLinecap="round" opacity="0.85">
            <line x1="3.8" y1="13.4" x2="6.6" y2="13.8" />
            <line x1="3.8" y1="15.2" x2="6.6" y2="15.2" />
            <line x1="28.2" y1="13.4" x2="25.4" y2="13.8" />
            <line x1="28.2" y1="15.2" x2="25.4" y2="15.2" />
          </g>
        </g>
      </g>
    </svg>
  )
}
