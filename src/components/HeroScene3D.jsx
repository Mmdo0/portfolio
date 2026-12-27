import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

const MAX_ROTATION = 8

// Key JSX line snippets that smoothly delete and re-type character-by-character
const TYPED_SNIPPETS = [
  [
    { text: '<', cls: 'text-text-muted' },
    { text: 'Studio', cls: 'text-accent-code font-semibold' },
    { text: ' craft', cls: 'text-text-body' },
    { text: '={', cls: 'text-text-muted' },
    { text: 'focus', cls: 'text-text-main' },
    { text: '} />', cls: 'text-text-muted' },
  ],
  [
    { text: '<', cls: 'text-text-muted' },
    { text: 'Motion', cls: 'text-accent-code font-semibold' },
    { text: ' ease', cls: 'text-text-body' },
    { text: '=', cls: 'text-text-muted' },
    { text: '"cubic-out"', cls: 'text-primary-glow' },
    { text: ' />', cls: 'text-text-muted' },
  ],
  [
    { text: '<', cls: 'text-text-muted' },
    { text: 'Interface', cls: 'text-accent-code font-semibold' },
    { text: ' fps', cls: 'text-text-body' },
    { text: '={', cls: 'text-text-muted' },
    { text: '60', cls: 'text-primary-glow' },
    { text: '} />', cls: 'text-text-muted' },
  ],
]

const AUDIO_BARS = [34, 72, 48, 92, 44, 80, 58, 40, 82, 50, 70, 38, 64, 46]

function getSnippetLength(tokens) {
  return tokens.reduce((sum, item) => sum + item.text.length, 0)
}

function renderSlicedTokens(tokens, count) {
  let remaining = count
  const nodes = []
  for (let i = 0; i < tokens.length; i += 1) {
    if (remaining <= 0) break
    const token = tokens[i]
    const slice = token.text.slice(0, remaining)
    remaining -= slice.length
    nodes.push(
      <span key={i} className={token.cls}>
        {slice}
      </span>
    )
  }
  return nodes
}

function formatTimecode(progress01) {
  const totalFrames = Math.round(progress01 * 8 * 24) // 00s -> 08s at 24fps
  const frames = totalFrames % 24
  const secs = Math.floor(totalFrames / 24) % 60
  const pad = (n) => String(n).padStart(2, '0')
  return `00:00:${pad(secs)}:${pad(frames)}`
}

// Evaluate cubic-bezier point along the Easing Curve SVG path: M 4 38 C 30 38, 36 6, 116 6
function evalEasingCurvePoint(t) {
  const u = 1 - t
  const x =
    u * u * u * 4 +
    3 * u * u * t * 30 +
    3 * u * t * t * 36 +
    t * t * t * 116
  const y =
    u * u * u * 38 +
    3 * u * u * t * 38 +
    3 * u * t * t * 6 +
    t * t * t * 6
  return { x, y }
}

const LOOP_SECONDS = 11.4

export default function HeroScene3D() {
  const stageRef = useRef(null)
  const hoveredRef = useRef(false)
  const prefersReducedMotion = useReducedMotion()

  // Live typing state for code line 04
  const [snippetIdx, setSnippetIdx] = useState(0)
  const [charCount, setCharCount] = useState(() => getSnippetLength(TYPED_SNIPPETS[0]))
  const [isDeleting, setIsDeleting] = useState(false)

  // Choreographed timeline state (seconds inside 11.4s loop)
  const [timelineClock, setTimelineClock] = useState(prefersReducedMotion ? 6.2 : 0)

  // Pointer & idle 3D parallax motion values
  const normXRaw = useMotionValue(0)
  const normYRaw = useMotionValue(0)
  const idleFloatRaw = useMotionValue(0)

  const springConfig = {
    stiffness: 110,
    damping: 20,
    mass: 0.75,
    restDelta: 0.005,
    restSpeed: 0.005,
  }

  const smoothX = useSpring(normXRaw, springConfig)
  const smoothY = useSpring(normYRaw, springConfig)
  const smoothFloat = useSpring(idleFloatRaw, { stiffness: 60, damping: 18 })

  const rotateY = useTransform(smoothX, [-1, 1], [-MAX_ROTATION, MAX_ROTATION])
  const rotateX = useTransform(smoothY, [-1, 1], [MAX_ROTATION, -MAX_ROTATION])

  const codeX = useTransform(smoothX, [-1, 1], [-5, 5])
  const codeY = useTransform(smoothY, [-1, 1], [-4, 4])

  const timelineX = useTransform(smoothX, [-1, 1], [10, -10])
  const timelineY = useTransform(smoothY, [-1, 1], [7, -7])

  const graphX = useTransform(smoothX, [-1, 1], [15, -15])
  const graphY = useTransform(smoothY, [-1, 1], [11, -11])

  // 1. Live code line type/delete effect
  useEffect(() => {
    if (prefersReducedMotion) return

    const currentLength = getSnippetLength(TYPED_SNIPPETS[snippetIdx])
    let delay = isDeleting ? 34 : 58

    if (!isDeleting && charCount === currentLength) {
      // Hold completed line before deleting
      delay = 2200
    } else if (isDeleting && charCount === 0) {
      // Brief pause on empty line before typing next snippet
      delay = 360
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentLength) {
        setCharCount((c) => c + 1)
      } else if (!isDeleting && charCount === currentLength) {
        setIsDeleting(true)
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1)
      } else {
        setIsDeleting(false)
        setSnippetIdx((idx) => (idx + 1) % TYPED_SNIPPETS.length)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion, snippetIdx, charCount, isDeleting])

  // 2. Unified animation loop: idle 3D float + choreographed timeline clock (~30fps UI cadence)
  useEffect(() => {
    if (prefersReducedMotion) return

    let rafId = 0
    const startTime = performance.now()
    let lastClockUpdate = 0

    const tick = (now) => {
      const elapsed = (now - startTime) / 1000
      idleFloatRaw.set(Math.sin(elapsed * 1.15) * 4.5)

      if (!hoveredRef.current) {
        normXRaw.set(Math.sin(elapsed * 0.72) * 0.4)
        normYRaw.set(Math.cos(elapsed * 0.56) * 0.3)
      }

      if (now - lastClockUpdate >= 33) {
        lastClockUpdate = now
        setTimelineClock(elapsed % LOOP_SECONDS)
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [prefersReducedMotion, normXRaw, normYRaw, idleFloatRaw])

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || !stageRef.current) return
    if (typeof window === 'undefined') return
    if (window.innerWidth < 1024 || !window.matchMedia('(pointer: fine)').matches) return

    hoveredRef.current = true
    const rect = stageRef.current.getBoundingClientRect()
    const relX = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const relY = ((e.clientY - rect.top) / rect.height) * 2 - 1

    normXRaw.set(Math.max(-1, Math.min(1, relX)))
    normYRaw.set(Math.max(-1, Math.min(1, relY)))
  }

  const handlePointerLeave = () => {
    hoveredRef.current = false
  }

  // Derive choreographed timeline phases from timelineClock
  // 0.0 - 0.55s: Empty tracks
  // 0.55 - 3.45s: Effects & clips drop in sequentially
  // 3.65 - 9.65s: Playhead sweeps 0% -> 100% playing the sequence
  // 9.65 - 10.65s: Hold at end
  // 10.65 - 11.4s: Clean reset fade before next loop
  const isResetting = !prefersReducedMotion && timelineClock >= 10.65
  const showV1Main = prefersReducedMotion || (timelineClock >= 0.55 && !isResetting)
  const showV1Lut = prefersReducedMotion || (timelineClock >= 1.25 && !isResetting)
  const showV2Motion = prefersReducedMotion || (timelineClock >= 1.95 && !isResetting)
  const showV2Fx = prefersReducedMotion || (timelineClock >= 2.55 && !isResetting)
  const showA1Audio = prefersReducedMotion || (timelineClock >= 3.05 && !isResetting)

  const isPlaying = !prefersReducedMotion && timelineClock >= 3.65 && timelineClock < 9.65
  const playProgress = prefersReducedMotion
    ? 0.34
    : timelineClock < 3.65
      ? 0
      : timelineClock >= 9.65
        ? (isResetting ? 0 : 1)
        : (timelineClock - 3.65) / 6.0

  const playheadPct = playProgress * 100
  const curveDot = evalEasingCurvePoint(playProgress)

  const statusLabel = isPlaying
    ? 'PLAY'
    : timelineClock >= 0.55 && timelineClock < 3.65
      ? 'BUILD'
      : 'SEQ 01'

  const clipClass = (visible, active) =>
    `transition-[transform,opacity,border-color,box-shadow,background-color] duration-400 ease-out ${
      visible
        ? 'opacity-100 scale-100 translate-y-0'
        : 'opacity-0 scale-95 -translate-y-1.5 pointer-events-none'
    } ${
      active
        ? 'border-primary-glow/85 shadow-[0_0_14px_rgba(122,184,255,0.35)]'
        : ''
    }`

  const v1MainActive = isPlaying && playheadPct >= 4 && playheadPct <= 42
  const v1LutActive = isPlaying && playheadPct >= 45 && playheadPct <= 93
  const v2MotionActive = isPlaying && playheadPct >= 14 && playheadPct <= 60
  const v2FxActive = isPlaying && playheadPct >= 65 && playheadPct <= 91

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      dir="ltr"
      aria-label="Interactive 3D studio preview of code editor, video timeline, and easing curve"
      className="relative w-full max-w-[465px] mx-auto py-4"
      style={{ perspective: '1200px' }}
    >
      {/* Breathing pale-blue & cool-slate ambient glow behind floating panels */}
      <div
        aria-hidden="true"
        className="animate-glow-breathe pointer-events-none absolute top-0 start-4 w-44 h-44 rounded-full blur-[48px]"
        style={{
          background:
            'radial-gradient(circle, rgba(122, 184, 255, 0.5) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-glow-breathe-alt pointer-events-none absolute bottom-0 end-2 w-48 h-48 rounded-full blur-[52px]"
        style={{
          background:
            'radial-gradient(circle, rgba(155, 181, 245, 0.42) 0%, transparent 72%)',
        }}
      />

      <motion.div
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          y: prefersReducedMotion ? 0 : smoothFloat,
          backfaceVisibility: 'hidden',
        }}
        className="relative w-full"
      >
        {/* Layer 1: Crisp Frosted Code Editor Window with Live Re-Typing Line */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : codeX,
            y: prefersReducedMotion ? 0 : codeY,
          }}
          className="relative rounded-[20px] glass-shell-border p-4 w-[92%] sm:w-[86%] overflow-hidden"
        >
          <span aria-hidden="true" className="glass-backdrop-fill pointer-events-none absolute inset-0 rounded-[20px]" />
          <span aria-hidden="true" className="glass-diagonal-sheen pointer-events-none absolute inset-0" />
          <span aria-hidden="true" className="studio-rim-line pointer-events-none absolute top-0 inset-x-5 h-[1px]" />
          <span aria-hidden="true" className="animate-rim-travel pointer-events-none absolute top-0 start-0 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-primary-glow/90 to-transparent" />

          <div className="relative z-10">
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/30" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-primary-glow animate-glow-breathe" />
                <span className="ms-2 font-mono text-[11px] font-medium text-text-muted">
                  Workspace.jsx
                </span>
              </div>
              <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary-glow/14 text-primary-glow border border-primary-glow/30">
                React 19
              </span>
            </div>

            <pre className="font-mono text-[11px] leading-[1.72] overflow-x-auto no-scrollbar text-left">
              <code>
                <span className="block px-1.5">
                  <span className="text-text-muted/50 select-none me-3">01</span>
                  <span className="text-primary-glow">const</span>{' '}
                  <span className="text-text-main font-semibold">Mmdo</span>{' '}
                  <span className="text-text-muted">= () =&gt; {'{'}</span>
                </span>
                <span className="block px-1.5">
                  <span className="text-text-muted/50 select-none me-3">02</span>
                  {'  '}
                  <span className="text-primary-glow">const</span>{' '}
                  <span className="text-text-main">focus</span>{' '}
                  <span className="text-text-muted">= [</span>
                  <span className="text-accent-code">&apos;UI&apos;</span>
                  <span className="text-text-muted">, </span>
                  <span className="text-accent-motion">&apos;Motion&apos;</span>
                  <span className="text-text-muted">];</span>
                </span>
                <span className="block px-1.5">
                  <span className="text-text-muted/50 select-none me-3">03</span>
                  {'  '}
                  <span className="text-primary-glow">return</span>{' '}
                  <span className="text-text-muted">(</span>
                </span>
                {/* Highlighted active typing/deleting line */}
                <span className="block px-1.5 -mx-0.5 rounded-md bg-primary-glow/[0.08] border-s-2 border-primary-glow min-h-[20px]">
                  <span className="text-primary-glow/90 select-none me-3">04</span>
                  {'    '}
                  {prefersReducedMotion
                    ? renderSlicedTokens(TYPED_SNIPPETS[0], getSnippetLength(TYPED_SNIPPETS[0]))
                    : renderSlicedTokens(TYPED_SNIPPETS[snippetIdx], charCount)}
                  <span
                    aria-hidden="true"
                    className="animate-caret inline-block align-middle ms-0.5 w-[6px] h-[13px] bg-primary-glow rounded-[1px] shadow-[0_0_8px_#7AB8FF]"
                  />
                </span>
                <span className="block px-1.5">
                  <span className="text-text-muted/50 select-none me-3">05</span>
                  {'  '}
                  <span className="text-text-muted">);</span>
                </span>
                <span className="block px-1.5">
                  <span className="text-text-muted/50 select-none me-3">06</span>
                  <span className="text-text-muted">{'};'}</span>
                </span>
              </code>
            </pre>
          </div>
        </motion.div>

        {/* Layer 3: Floating Speed Graph Widget (tracker dot syncs with timeline playhead) */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : graphX,
            y: prefersReducedMotion ? 0 : graphY,
          }}
          className="hidden sm:block absolute -top-3.5 end-0 z-20 rounded-[16px] glass-shell-border p-2.5 w-[150px] overflow-hidden"
        >
          <span aria-hidden="true" className="glass-backdrop-fill pointer-events-none absolute inset-0 rounded-[16px]" />
          <span aria-hidden="true" className="glass-diagonal-sheen pointer-events-none absolute inset-0" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono text-[9px] font-semibold tracking-wider text-text-body uppercase">
                Easing Curve
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                  isPlaying
                    ? 'bg-primary-glow shadow-[0_0_8px_#7AB8FF]'
                    : 'bg-text-muted/60'
                }`}
              />
            </div>
            <svg viewBox="0 0 120 44" className="w-full h-9 overflow-visible" fill="none" aria-hidden="true">
              <line x1="4" y1="38" x2="116" y2="38" stroke="rgba(148,163,184,0.22)" strokeWidth="1" />
              <line x1="4" y1="22" x2="116" y2="22" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="4" y1="38" x2="36" y2="8" stroke="rgba(122,184,255,0.4)" strokeWidth="1" />
              <line x1="116" y1="6" x2="82" y2="6" stroke="rgba(148,163,184,0.4)" strokeWidth="1" />
              <path d="M 4 38 C 30 38, 36 6, 116 6" stroke="#7AB8FF" strokeWidth="2.1" strokeLinecap="round" />
              <circle cx="36" cy="8" r="2" fill="#BAE6FD" />
              <circle cx="82" cy="6" r="2" fill="#94A3B8" />
              <rect x="1.5" y="35.5" width="5" height="5" rx="1" transform="rotate(45 4 38)" fill="#7AB8FF" />
              <rect x="113.5" y="3.5" width="5" height="5" rx="1" transform="rotate(45 116 6)" fill="#F3F6FA" />
              {/* Live playhead dot gliding along the easing curve */}
              {isPlaying && (
                <g>
                  <circle cx={curveDot.x} cy={curveDot.y} r="5.5" fill="rgba(122,184,255,0.28)" />
                  <circle cx={curveDot.x} cy={curveDot.y} r="2.8" fill="#F3F6FA" stroke="#7AB8FF" strokeWidth="1.2" />
                </g>
              )}
            </svg>
          </div>
        </motion.div>

        {/* Layer 2: Choreographed Timeline (Empty -> Effects Added Sequentially -> Playhead Sweeps & Plays) */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : timelineX,
            y: prefersReducedMotion ? 0 : timelineY,
          }}
          className="relative z-10 rounded-[20px] glass-shell-border p-3.5 sm:p-4 w-[92%] sm:w-[86%] ms-auto -mt-5 overflow-hidden"
        >
          <span aria-hidden="true" className="glass-backdrop-fill pointer-events-none absolute inset-0 rounded-[20px]" />
          <span aria-hidden="true" className="glass-diagonal-sheen pointer-events-none absolute inset-0" />
          <span aria-hidden="true" className="studio-rim-line pointer-events-none absolute top-0 inset-x-5 h-[1px]" />

          <div className="relative z-10">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isPlaying
                      ? 'bg-primary-glow shadow-[0_0_10px_#7AB8FF]'
                      : 'bg-text-muted/60'
                  }`}
                />
                <span className="font-mono text-[11px] text-text-main font-semibold tracking-wider tabular-nums">
                  {formatTimecode(playProgress)}
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-text-muted">
                <span>24 FPS</span>
                <span
                  className={`px-2 py-0.5 rounded border transition-colors duration-300 ${
                    isPlaying
                      ? 'bg-primary-glow/20 text-text-main border-primary-glow/60'
                      : 'bg-white/[0.06] text-primary-glow border-primary-glow/28'
                  }`}
                >
                  {statusLabel}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[9px] text-text-muted/70 mb-1.5 ps-10 pe-1">
              <span>00s</span>
              <span>02s</span>
              <span>04s</span>
              <span>06s</span>
              <span>08s</span>
            </div>

            <div className="relative space-y-2">
              {/* Synchronized Playhead — parked at 00s during BUILD, sweeps cleanly across during PLAY */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 start-10 end-1 z-20"
              >
                <div
                  className="absolute inset-y-0 w-[1.5px] transition-opacity duration-300"
                  style={{
                    left: `${playheadPct}%`,
                    opacity: isResetting ? 0 : 1,
                    background: isPlaying
                      ? '#7AB8FF'
                      : 'rgba(148, 163, 184, 0.55)',
                    boxShadow: isPlaying
                      ? '0 0 12px rgba(122, 184, 255, 0.95)'
                      : 'none',
                  }}
                >
                  <span
                    className={`absolute -top-1 -start-[3.5px] w-2 h-2 rotate-45 rounded-[1px] border ${
                      isPlaying
                        ? 'bg-text-main border-primary-glow shadow-[0_0_8px_#7AB8FF]'
                        : 'bg-text-muted border-white/40'
                    }`}
                  />
                </div>
              </div>

              {/* Track V2 (Effects drop in AFTER V1 clips) */}
              <div className="flex items-center gap-2">
                <span className="w-8 shrink-0 font-mono text-[9px] text-primary-glow">V2</span>
                <div className="relative flex-1 h-6 rounded-md bg-navy-deep/85 border border-white/8 overflow-hidden">
                  <div
                    className={`absolute inset-y-1 start-[14%] w-[46%] rounded bg-primary-glow/18 border border-primary-glow/40 flex items-center justify-between px-2 ${clipClass(
                      showV2Motion,
                      v2MotionActive
                    )}`}
                  >
                    <span className="w-1.5 h-1.5 rotate-45 bg-text-main" />
                    <span className="font-mono text-[9px] text-text-main truncate">Motion_Comp</span>
                    <span className="w-1.5 h-1.5 rotate-45 bg-primary-glow" />
                  </div>
                  <div
                    className={`absolute inset-y-1 start-[65%] w-[26%] rounded bg-white/[0.08] border border-white/18 flex items-center justify-center ${clipClass(
                      showV2Fx,
                      v2FxActive
                    )}`}
                  >
                    <span className="w-1.5 h-1.5 rotate-45 bg-primary-glow" />
                  </div>
                </div>
              </div>

              {/* Track V1 (Base clips drop in first) */}
              <div className="flex items-center gap-2">
                <span className="w-8 shrink-0 font-mono text-[9px] text-text-body">V1</span>
                <div className="relative flex-1 h-6 rounded-md bg-navy-deep/85 border border-white/8 overflow-hidden">
                  <div
                    className={`absolute inset-y-1 start-[4%] w-[38%] rounded bg-white/[0.08] border border-white/18 flex items-center justify-between px-2 ${clipClass(
                      showV1Main,
                      v1MainActive
                    )}`}
                  >
                    <span className="font-mono text-[9px] text-text-body truncate">Main_Edit</span>
                    <span className="w-1.5 h-1.5 rotate-45 bg-primary-glow" />
                  </div>
                  <div
                    className={`absolute inset-y-1 start-[45%] w-[48%] rounded bg-primary-glow/14 border border-primary-glow/32 flex items-center justify-between px-2 ${clipClass(
                      showV1Lut,
                      v1LutActive
                    )}`}
                  >
                    <span className="w-1.5 h-1.5 rotate-45 bg-text-body" />
                    <span className="font-mono text-[9px] text-text-main truncate">Color_LUT</span>
                    <span className="w-1.5 h-1.5 rotate-45 bg-text-main" />
                  </div>
                </div>
              </div>

              {/* Track A1 (Audio waveform reacts right where the playhead sweeps!) */}
              <div className="flex items-center gap-2">
                <span className="w-8 shrink-0 font-mono text-[9px] text-text-muted">A1</span>
                <div className="relative flex-1 h-5 rounded-md bg-navy-deep/85 border border-white/8 overflow-hidden">
                  <div
                    className={`absolute inset-y-1 start-[8%] w-[82%] rounded bg-white/[0.05] border border-white/12 flex items-center justify-around px-2 ${clipClass(
                      showA1Audio,
                      isPlaying
                    )}`}
                  >
                    {AUDIO_BARS.map((baseH, idx) => {
                      const barPct = 8 + (idx / (AUDIO_BARS.length - 1)) * 82
                      const dist = Math.abs(playheadPct - barPct)
                      const boost = isPlaying && dist < 14 ? 1 - dist / 14 : 0
                      const scaleY = isPlaying ? 0.35 + boost * 0.65 : 0.42
                      return (
                        <span
                          key={idx}
                          className={`w-[2px] rounded-full transition-transform duration-150 ${
                            boost > 0.35 ? 'bg-text-main' : 'bg-primary-glow/75'
                          }`}
                          style={{
                            height: `${baseH}%`,
                            transform: `scaleY(${scaleY.toFixed(2)})`,
                          }}
                        />
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
