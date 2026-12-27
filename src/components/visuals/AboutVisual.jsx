import { useTranslation } from 'react-i18next'

export default function AboutVisual() {
  const { t } = useTranslation()

  return (
    <div
      dir="ltr"
      className="relative flex items-center justify-center min-h-[220px] sm:min-h-[240px] w-full"
    >
      {/* Breathing pale-blue ambient halo behind the portrait */}
      <div
        aria-hidden="true"
        className="animate-glow-breathe absolute w-44 h-44 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(122,184,255,0.52) 0%, rgba(100,116,139,0.22) 60%, transparent 100%)',
        }}
      />

      {/* Slowly rotating architectural orbit rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="animate-slow-spin w-52 h-52 sm:w-56 sm:h-56"
        fill="none"
      >
        <circle
          cx="120"
          cy="120"
          r="108"
          stroke="rgba(122,184,255,0.42)"
          strokeWidth="1.2"
          strokeDasharray="8 7"
        />
        <circle
          cx="120"
          cy="120"
          r="86"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <rect x="116.5" y="8.5" width="7" height="7" rx="1.5" transform="rotate(45 120 12)" fill="#7AB8FF" />
        <rect x="116.5" y="224.5" width="7" height="7" rx="1.5" transform="rotate(45 120 228)" fill="#94A3B8" />
        <circle cx="12" cy="120" r="3" fill="#CBD5E1" />
        <circle cx="228" cy="120" r="3" fill="#7AB8FF" />
      </svg>

      {/* Center Frosted Portrait Medallion (replaces text box per user request) */}
      <div className="glass-panel absolute w-36 h-36 sm:w-40 sm:h-40 rounded-[28px] p-1.5 border-primary-glow/40 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)]">
        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt={t('hero.name')}
          width="160"
          height="160"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-[center_20%] rounded-[22px] contrast-[1.03]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-[22px] ring-1 ring-inset ring-white/18"
        />
      </div>

      {/* Gently floating glass craft badges */}
      <div
        aria-hidden="true"
        className="animate-float-gentle glass-capsule absolute top-2 start-1 sm:start-2 px-3 py-1 rounded-full flex items-center gap-1.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-primary-glow shadow-[0_0_8px_#7AB8FF]" />
        <span className="font-mono text-[10px] font-semibold text-text-body">Front-End</span>
      </div>

      <div
        aria-hidden="true"
        className="animate-float-gentle-delayed glass-capsule absolute bottom-2 end-1 sm:end-2 px-3 py-1 rounded-full flex items-center gap-1.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-text-main shadow-[0_0_8px_#CBD5E1]" />
        <span className="font-mono text-[10px] font-semibold text-text-body">Motion Design</span>
      </div>
    </div>
  )
}
