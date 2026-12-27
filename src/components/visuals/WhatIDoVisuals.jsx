export function DevCraftVisual() {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative h-32 w-full rounded-[14px] overflow-hidden bg-navy-deep/85 border border-primary-glow/22 p-3 mb-4"
    >
      <div
        className="absolute -top-6 -end-6 w-32 h-32 rounded-full blur-2xl opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(122,184,255,0.55) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="glass-sub rounded-lg px-2.5 py-1 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary-glow/80" />
          </div>
          <span className="font-mono text-[9px] font-semibold text-primary-glow">
            &lt;Architecture /&gt;
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2 items-end">
          <div className="col-span-8 glass-sub rounded-lg p-2 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-12 rounded-full bg-primary-glow/75" />
              <span className="h-1.5 w-5 rounded-full bg-white/20" />
            </div>
            <div className="h-1 w-full rounded-full bg-white/12" />
            <div className="h-1 w-3/4 rounded-full bg-white/12" />
            <div className="flex items-center gap-1 pt-0.5">
              <span className="px-1.5 py-0.5 rounded bg-primary-glow/14 border border-primary-glow/35 font-mono text-[8px] text-primary-glow">
                React
              </span>
              <span className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/12 font-mono text-[8px] text-text-body">
                Tailwind
              </span>
            </div>
          </div>

          <div className="col-span-4 glass-sub rounded-lg p-2 flex flex-col items-center justify-center gap-1">
            <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
              <circle cx="20" cy="20" r="2.8" fill="#7AB8FF" />
              <ellipse cx="20" cy="20" rx="15" ry="6" stroke="#7AB8FF" strokeWidth="1.4" />
              <ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(60 20 20)" stroke="#94A3B8" strokeWidth="1.4" />
              <ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(120 20 20)" stroke="#7AB8FF" strokeOpacity="0.65" strokeWidth="1.4" />
            </svg>
            <span className="font-mono text-[8px] text-text-muted">Clean UI</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MotionCraftVisual() {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative h-32 w-full rounded-[14px] overflow-hidden bg-navy-deep/85 border border-primary-glow/22 p-3 mb-4"
    >
      <div
        className="absolute -top-6 -start-4 w-32 h-32 rounded-full blur-2xl opacity-32"
        style={{
          background: 'radial-gradient(circle, rgba(155,181,245,0.5) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="glass-sub rounded-md px-2 py-0.5 inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-glow" />
            <span className="font-mono text-[9px] font-semibold text-text-body">
              SEQ · 24FPS
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="w-4 h-4 rounded-full border border-white/25 bg-white/[0.06]" />
            <span className="w-4 h-4 rounded-full border border-primary-glow/55 bg-primary-glow/15" />
            <span className="w-4 h-4 rounded-full border border-white/25 bg-white/[0.06]" />
          </div>
        </div>

        <div className="glass-sub rounded-lg px-2.5 py-2 relative overflow-hidden">
          <svg viewBox="0 0 240 48" className="w-full h-11 overflow-visible" fill="none">
            <line x1="0" y1="40" x2="240" y2="40" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="0" y1="22" x2="240" y2="22" stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="12" y1="40" x2="64" y2="10" stroke="rgba(148,163,184,0.45)" strokeWidth="1" />
            <line x1="126" y1="10" x2="180" y2="38" stroke="rgba(122,184,255,0.5)" strokeWidth="1" />
            <path
              d="M 12 40 C 52 40, 64 10, 126 10 C 172 10, 186 34, 228 12"
              stroke="#7AB8FF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect x="9" y="37" width="6" height="6" rx="1" transform="rotate(45 12 40)" fill="#94A3B8" />
            <rect x="123" y="7" width="6" height="6" rx="1" transform="rotate(45 126 10)" fill="#F3F6FA" />
            <rect x="225" y="9" width="6" height="6" rx="1" transform="rotate(45 228 12)" fill="#7AB8FF" />
            <circle cx="64" cy="10" r="2.2" fill="#BAE6FD" />
            <circle cx="180" cy="38" r="2.2" fill="#94A3B8" />
          </svg>
        </div>
      </div>
    </div>
  )
}
