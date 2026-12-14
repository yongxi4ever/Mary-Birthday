type Osc = OscillatorType

class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private musicGain: GainNode | null = null
  private musicTimer: number | null = null
  private musicOn = false
  private musicStep = 0

  ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext
      if (!AC) return null
      try {
        this.ctx = new AC()
        this.master = this.ctx.createGain()
        this.master.gain.value = 0.55
        this.master.connect(this.ctx.destination)
        this.musicGain = this.ctx.createGain()
        this.musicGain.gain.value = 0
        this.musicGain.connect(this.master)
      } catch {
        this.ctx = null
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  private tone(
    freq: number,
    dur: number,
    type: Osc = 'square',
    gain = 0.05,
    delay = 0,
    destination?: AudioNode,
  ) {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const t0 = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t0)
    g.gain.setValueAtTime(0.0001, t0)
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    osc.connect(g)
    g.connect(destination ?? this.master)
    osc.start(t0)
    osc.stop(t0 + dur + 0.03)
  }

  click() {
    this.tone(540, 0.06, 'square', 0.045)
  }

  start() {
    this.ensure()
    this.tone(660, 0.07, 'square', 0.05)
    this.tone(990, 0.1, 'square', 0.045, 0.07)
  }

  move() {
    this.tone(430, 0.05, 'triangle', 0.03)
  }

  bump() {
    this.tone(150, 0.09, 'square', 0.04)
  }

  collect() {
    const notes = [784, 988, 1319]
    notes.forEach((n, i) => this.tone(n, 0.14, 'triangle', 0.05, i * 0.07))
  }

  open() {
    const notes = [523, 659, 784, 1046]
    notes.forEach((n, i) => this.tone(n, 0.16, 'square', 0.045, i * 0.09))
  }

  wish() {
    ;[880, 1109, 1319, 1568].forEach((n, i) =>
      this.tone(n, 0.18, 'triangle', 0.045, i * 0.08),
    )
  }

  blow() {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const dur = 0.5
    const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      const fade = 1 - i / data.length
      data[i] = (Math.random() * 2 - 1) * fade * fade
    }
    const src = ctx.createBufferSource()
    src.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1400, ctx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + dur)
    const g = ctx.createGain()
    g.gain.value = 0.28
    src.connect(filter)
    filter.connect(g)
    g.connect(this.master)
    src.start()
    this.tone(330, 0.35, 'sine', 0.05)
  }

  fanfare() {
    const melody = [523, 659, 784, 1046, 784, 1046, 1319]
    melody.forEach((n, i) =>
      this.tone(n, 0.24, 'square', 0.05, i * 0.14),
    )
  }

  celebrate() {
    const melody = [659, 784, 988, 1319, 1568, 1319, 1976]
    melody.forEach((n, i) =>
      this.tone(n, 0.2, i % 2 ? 'square' : 'triangle', 0.045, i * 0.1),
    )
  }

  toggleMusic(): boolean {
    const ctx = this.ensure()
    if (!ctx) return false
    this.musicOn = !this.musicOn
    if (this.musicOn) {
      this.startMusicLoop()
    } else {
      this.stopMusicLoop()
    }
    return this.musicOn
  }

  get isMusicOn() {
    return this.musicOn
  }

  private startMusicLoop() {
    if (this.musicTimer != null) return
    const pattern = [
      523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 698.46, 880,
      1174.66, 880, 698.46, 659.25, 783.99, 987.77, 1318.51, 987.77, 783.99,
      698.46, 880, 1046.5, 1396.91, 1046.5, 880,
    ]
    const bass = [130.81, 146.83, 164.81, 174.61]
    this.musicStep = 0
    const tick = () => {
      if (!this.musicGain) return
      const note = pattern[this.musicStep % pattern.length]
      this.tone(note, 0.5, 'triangle', 0.035, 0, this.musicGain)
      if (this.musicStep % 4 === 0) {
        this.tone(bass[(this.musicStep / 4) % bass.length], 0.7, 'sine', 0.05, 0, this.musicGain)
      }
      this.musicStep++
    }
    this.musicGain?.gain.setTargetAtTime(0.5, this.ensure()!.currentTime, 0.4)
    tick()
    this.musicTimer = window.setInterval(tick, 440)
  }

  private stopMusicLoop() {
    if (this.musicTimer != null) {
      window.clearInterval(this.musicTimer)
      this.musicTimer = null
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2)
    }
  }
}

export const audio = new AudioEngine()
