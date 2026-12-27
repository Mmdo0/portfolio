export function ProjectVisual({ projectId }) {
  // ID 2: ALPR Studio — Clean Technical Plate Vision HUD
  if (projectId === 2) {
    return (
      <div
        dir="ltr"
        aria-hidden="true"
        className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-navy-deep/90 border border-primary-glow/22 mb-4 p-3 flex flex-col justify-between"
      >
        <div
          className="absolute -top-8 -end-6 w-32 h-32 rounded-full blur-2xl opacity-32"
          style={{
            background: 'radial-gradient(circle, rgba(122,184,255,0.55) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[9px]">
          <span className="px-1.5 py-0.5 rounded bg-primary-glow/14 border border-primary-glow/35 text-primary-glow font-semibold">
            YOLOv8 · ONNX
          </span>
          <span className="text-text-muted">OCR LIVE</span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center">
          <div className="relative px-2.5 py-2 rounded-lg border border-primary-glow/65 bg-navy-surface/80">
            <div className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-primary-glow shadow-[0_0_8px_#7AB8FF]" />
            <div className="flex items-stretch rounded overflow-hidden border border-white/30 bg-[#EEF2F7] text-navy-deep">
              <div className="w-4 bg-[#2563EB] text-white flex items-center justify-center px-0.5 py-0.5">
                <span className="font-mono text-[6px] font-bold">IR</span>
              </div>
              <div className="px-2.5 py-0.5 font-mono text-xs font-black tracking-wider flex items-center gap-1">
                <span>48</span>
                <span className="font-sans text-xs">ب</span>
                <span>724</span>
              </div>
              <div className="border-s border-navy-deep/20 px-1.5 py-0.5 flex items-center">
                <span className="font-mono text-[9px] font-black">18</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[8px] text-text-muted">
          <span>IRAN / EU / US</span>
          <span className="text-primary-glow">BROWSER AI</span>
        </div>
      </div>
    )
  }

  // ID 3: Bone Fracture AI — Monochrome Medical X-Ray HUD
  if (projectId === 3) {
    return (
      <div
        dir="ltr"
        aria-hidden="true"
        className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-navy-deep/90 border border-primary-glow/22 mb-4 p-3 flex flex-col justify-between"
      >
        <div
          className="absolute -bottom-8 -start-6 w-36 h-36 rounded-full blur-2xl opacity-32"
          style={{
            background: 'radial-gradient(circle, rgba(122,184,255,0.5) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[9px]">
          <span className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/15 text-text-body font-semibold">
            CNN · X-RAY
          </span>
          <span className="text-primary-glow font-semibold">TF.JS</span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center">
          <svg viewBox="0 0 180 76" className="w-36 h-16" fill="none">
            <path d="M72 70V44M84 70V40M96 70V40M108 70V44" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="66" y="30" width="48" height="14" rx="7" stroke="#CBD5E1" strokeOpacity="0.55" strokeWidth="2" fill="rgba(148,163,184,0.12)" />
            <path d="M72 30L66 10M84 28L82 7M96 28L98 7M108 30L114 12" stroke="#CBD5E1" strokeOpacity="0.6" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="94" cy="38" r="18" fill="rgba(122,184,255,0.14)" stroke="#7AB8FF" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="94" cy="38" r="6" fill="rgba(122,184,255,0.28)" stroke="#F3F6FA" strokeWidth="1.2" />
            <path d="M64 20V13H71M116 20V13H109M64 56V63H71M116 56V63H109" stroke="#7AB8FF" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[8px] text-text-muted">
          <span>WRIST SCAN</span>
          <span className="text-primary-glow">DIAGNOSTIC</span>
        </div>
      </div>
    )
  }

  // ID 1: Monopoly Game — Minimal Slate Board Preview
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-navy-deep/90 border border-white/14 mb-4 p-3 flex flex-col justify-between"
    >
      <div
        className="absolute -top-6 start-6 w-32 h-32 rounded-full blur-2xl opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(148,163,184,0.5) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[9px]">
        <span className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/14 text-text-body font-semibold">
          REACT LOGIC
        </span>
        <span className="text-text-muted">IN PROGRESS</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center gap-3">
        <div className="grid grid-cols-3 gap-1 -rotate-6 p-1.5 rounded-lg glass-sub">
          <span className="w-6 h-6 rounded bg-primary-glow/22 border border-primary-glow/40" />
          <span className="w-6 h-6 rounded bg-white/[0.08] border border-white/18" />
          <span className="w-6 h-6 rounded bg-primary-glow/16 border border-primary-glow/30" />
          <span className="w-6 h-6 rounded bg-white/[0.06] border border-white/15" />
          <span className="w-6 h-6 rounded bg-navy-deep border border-white/15 flex items-center justify-center font-display text-[8px] font-bold text-primary-glow">
            GO
          </span>
          <span className="w-6 h-6 rounded bg-white/[0.08] border border-white/18" />
        </div>

        <div className="w-8 h-8 rounded-lg bg-white/[0.08] border border-white/25 rotate-6 grid grid-cols-2 place-items-center p-1.5">
          <span className="w-1 h-1 rounded-full bg-text-main" />
          <span className="w-1 h-1 rounded-full bg-text-main" />
          <span className="w-1 h-1 rounded-full bg-text-main" />
          <span className="w-1 h-1 rounded-full bg-text-main" />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[8px] text-text-muted">
        <span>BOARD ENGINE</span>
        <span>CUSTOM UI</span>
      </div>
    </div>
  )
}
