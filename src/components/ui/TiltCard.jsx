import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

const MAX_TILT = 6

const ACCENT_GLOW = {
  primary: 'rgba(122, 184, 255, 0.28)',
  code: 'rgba(138, 212, 255, 0.26)',
  motion: 'rgba(155, 181, 245, 0.28)',
}

const ACCENT_BORDER = {
  primary: 'hover:border-primary-glow/55',
  code: 'hover:border-accent-code/55',
  motion: 'hover:border-accent-motion/55',
}

export default function TiltCard({
  children,
  accent = 'primary',
  glowColor,
  ambientGlow = false,
  className = '',
  contentClassName = '',
  onClick,
  role,
  tabIndex,
  onKeyDown,
  'aria-label': ariaLabel,
}) {
  const cardRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  const rotateXRaw = useMotionValue(0)
  const rotateYRaw = useMotionValue(0)
  const glareXRaw = useMotionValue(0)
  const glareYRaw = useMotionValue(0)

  // Tight restDelta/restSpeed ensures spring snaps cleanly to exact 0deg with zero sub-pixel blur
  const springConfig = {
    stiffness: 240,
    damping: 26,
    mass: 0.6,
    restDelta: 0.01,
    restSpeed: 0.01,
  }
  const rotateX = useSpring(rotateXRaw, springConfig)
  const rotateY = useSpring(rotateYRaw, springConfig)
  const glareX = useSpring(glareXRaw, { stiffness: 300, damping: 30 })
  const glareY = useSpring(glareYRaw, { stiffness: 300, damping: 30 })

  const canTilt = () => {
    if (prefersReducedMotion) return false
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine)').matches
  }

  const handlePointerMove = (e) => {
    if (!canTilt() || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width
    const relY = (e.clientY - rect.top) / rect.height

    rotateYRaw.set((relX - 0.5) * 2 * MAX_TILT)
    rotateXRaw.set((0.5 - relY) * 2 * MAX_TILT)
    glareXRaw.set(e.clientX - rect.left - 140)
    glareYRaw.set(e.clientY - rect.top - 140)
  }

  const handlePointerEnter = () => {
    if (canTilt()) setHovered(true)
  }

  const handlePointerLeave = () => {
    setHovered(false)
    rotateXRaw.set(0)
    rotateYRaw.set(0)
  }

  const resolvedGlow = glowColor || ACCENT_GLOW[accent] || ACCENT_GLOW.primary
  const borderClass = ACCENT_BORDER[accent] || ACCENT_BORDER.primary

  return (
    <div
      className={`relative h-full group ${className}`}
      style={{ perspective: '1100px' }}
    >
      {/* Subtle breathing / hover pale-blue glow under card */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-2 rounded-[24px] blur-2xl transition-opacity duration-300 ${
          ambientGlow
            ? 'opacity-40 group-hover:opacity-85 group-focus-within:opacity-85'
            : 'opacity-15 group-hover:opacity-75 group-focus-within:opacity-75'
        }`}
        style={{
          background: `radial-gradient(circle at 50% 60%, ${resolvedGlow}, transparent 72%)`,
        }}
      />

      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={onClick}
        onKeyDown={onKeyDown}
        role={role}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          backfaceVisibility: 'hidden',
        }}
        className={`relative h-full rounded-[20px] glass-shell-border transition-colors duration-200 overflow-hidden ${borderClass} ${contentClassName}`}
      >
        {/* Isolated frosted glass backdrop layer so foreground text stays 100% razor-sharp */}
        <div
          aria-hidden="true"
          className="glass-backdrop-fill pointer-events-none absolute inset-0 rounded-[20px]"
        />

        {/* Diagonal glass sheen + cursor glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]"
        >
          <span className="glass-diagonal-sheen absolute inset-0" />
          <motion.div
            className="absolute top-0 left-0 w-[280px] h-[280px] rounded-full transition-opacity duration-200"
            style={{
              x: glareX,
              y: glareY,
              opacity: hovered && !prefersReducedMotion ? 1 : 0,
              background:
                'radial-gradient(circle, rgba(226, 240, 255, 0.15) 0%, rgba(122, 184, 255, 0.09) 40%, transparent 72%)',
            }}
          />
        </div>

        {/* Fine pale-blue top rim highlight */}
        <span
          aria-hidden="true"
          className="studio-rim-line pointer-events-none absolute top-0 inset-x-5 h-[1px] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Sharp foreground content */}
        <div className="relative z-10 h-full flex flex-col">
          {children}
        </div>
      </motion.div>
    </div>
  )
}
