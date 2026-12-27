import { useLocation } from 'react-router-dom'

export default function AnimatedBackground() {
  const { pathname } = useLocation()

  if (pathname !== '/') {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-screen min-h-[640px] max-h-[1050px] overflow-hidden select-none"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(160, 185, 220, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(160, 185, 220, 0.055) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.45) 55%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.45) 55%, transparent 100%)',
        }}
      />
    </div>
  )
}
