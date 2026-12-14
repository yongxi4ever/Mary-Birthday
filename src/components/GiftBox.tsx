const BASE_W = 150
const BASE_H = 138

export function GiftBox({
  size = 150,
  open = false,
  shaking = false,
  onOpen,
  disabled = false,
}: {
  size?: number
  open?: boolean
  shaking?: boolean
  onOpen?: () => void
  disabled?: boolean
}) {
  const scale = size / BASE_W
  return (
    <div
      className={`giftbox ${open ? 'is-open' : ''} ${shaking ? 'is-shaking' : ''}`}
      style={{ width: size, height: size * (BASE_H / BASE_W) }}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="open the birthday gift"
      aria-disabled={disabled}
      onClick={() => {
        if (!disabled) onOpen?.()
      }}
      onKeyDown={(e) => {
        if (disabled) return
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen?.()
        }
      }}
    >
      <div
        className="gift-scale"
        style={{ transform: `scale(${scale})` }}
      >
        <span className="gift-glow" />
        <span className="gift-spark s1" />
        <span className="gift-spark s2" />
        <span className="gift-spark s3" />

        <div className="gift-base">
          <span className="gift-ribbon-v" />
          <span className="gift-ribbon-h" />
          <span className="gift-shine" />
        </div>

        <div className="gift-lid">
          <span className="gift-ribbon-v lid-v" />
          <span className="gift-lid-shine" />
          <div className="gift-bow">
            <span className="loop loop-l" />
            <span className="loop loop-r" />
            <span className="knot" />
          </div>
        </div>
      </div>
    </div>
  )
}
