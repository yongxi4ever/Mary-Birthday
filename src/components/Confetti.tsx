import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  g: number
  rot: number
  vr: number
  size: number
  color: string
  life: number
  max: number
  shape: number
}

const COLORS = [
  '#ff9ec2',
  '#ffd98a',
  '#9be8c9',
  '#c9b6f0',
  '#fff6e9',
  '#ffb3d1',
  '#a98fe0',
]

export function Confetti({
  rain = true,
  burstKey = 0,
  density = 1,
}: {
  rain?: boolean
  burstKey?: number
  density?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const rainRef = useRef(rain)
  const burstRef = useRef<((n: number) => void) | null>(null)
  const reducedRef = useRef(false)
  rainRef.current = rain

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedRef.current = mq.matches
    const onChange = () => (reducedRef.current = mq.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  useEffect(() => {
    if (!burstKey || !burstRef.current) return
    burstRef.current(Math.round(70 / density))
  }, [burstKey, density])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 1
    let h = 1

    const fit = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(canvas)

    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)]

    const spawnBurst = (cx: number, cy: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const ang = rand(0, Math.PI * 2)
        const sp = rand(50, 190)
        particles.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - 50,
          g: rand(150, 280),
          rot: rand(0, Math.PI),
          vr: rand(-10, 10),
          size: rand(3, 7),
          color: pick(),
          life: 1,
          max: rand(0.9, 1.8),
          shape: Math.random() < 0.32 ? 1 : 0,
        })
      }
    }
    burstRef.current = (n) => spawnBurst(w / 2, h * 0.4, n)

    const spawnRain = () => {
      particles.current.push({
        x: rand(0, w),
        y: -10,
        vx: rand(-25, 25),
        vy: rand(45, 95),
        g: 28,
        rot: rand(0, Math.PI),
        vr: rand(-7, 7),
        size: rand(3, 7),
        color: pick(),
        life: 1,
        max: rand(3, 6),
        shape: Math.random() < 0.3 ? 1 : 0,
      })
    }

    spawnBurst(w / 2, h * 0.4, Math.round(45 / density))

    let last = performance.now()
    let fireTimer = 0.6
    let raf = 0

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      if (rainRef.current) {
        const rate = reducedRef.current ? 0 : 2 * density
        for (let i = 0; i < rate; i++) {
          if (particles.current.length < 240) spawnRain()
        }
        fireTimer -= dt
        if (fireTimer <= 0 && !reducedRef.current) {
          fireTimer = rand(0.9, 1.6)
          spawnBurst(rand(w * 0.2, w * 0.8), rand(h * 0.2, h * 0.55), 26)
        }
      }

      const arr = particles.current
      for (let i = arr.length - 1; i >= 0; i--) {
        const p = arr[i]
        p.life -= dt / p.max
        if (p.life <= 0 || p.y > h + 40) {
          arr.splice(i, 1)
          continue
        }
        p.vy += p.g * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.rot += p.vr * dt

        const alpha = p.life < 0.3 ? Math.max(0, p.life / 0.3) : 1
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        if (p.shape === 1) {
          const s = p.size
          ctx.fillRect(-s * 0.5, -s * 0.14, s, s * 0.28)
          ctx.fillRect(-s * 0.14, -s * 0.5, s * 0.28, s)
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62)
        }
        ctx.restore()
      }
      ctx.globalAlpha = 1

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      burstRef.current = null
    }
  }, [density])

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />
}
