export function SkillIcon({ name }) {
  const key = (name || '').toLowerCase()
  const box =
    'w-6 h-6 rounded-md bg-slate-raised/90 border border-primary-glow/28 text-primary-glow inline-flex items-center justify-center shrink-0'

  if (key.includes('after') || key.includes('افترافکت')) {
    return <span className={`${box} font-display text-[10px] font-bold`}>Ae</span>
  }
  if (key.includes('premiere') || key.includes('پریمیر')) {
    return <span className={`${box} font-display text-[10px] font-bold`}>Pr</span>
  }
  if (key.includes('motion') || key.includes('موشن')) {
    return (
      <span className={box}>
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
          <path d="M4 18C9 18 10 6 20 6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <rect x="2.5" y="15.5" width="3.8" height="3.8" transform="rotate(45 4.4 17.4)" fill="#F3F6FA" />
          <rect x="17.5" y="4.2" width="3.8" height="3.8" transform="rotate(45 19.4 6.1)" fill="currentColor" />
        </svg>
      </span>
    )
  }
  if (key.includes('video') || key.includes('ادیت')) {
    return (
      <span className={box}>
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor" />
        </svg>
      </span>
    )
  }
  if (key.includes('color') || key.includes('رنگ')) {
    return (
      <span className={box}>
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
          <circle cx="12" cy="8.5" r="3.8" stroke="#7AB8FF" strokeWidth="1.8" />
          <circle cx="8.5" cy="14.5" r="3.8" stroke="#94A3B8" strokeWidth="1.8" />
          <circle cx="15.5" cy="14.5" r="3.8" stroke="#E2E8F0" strokeWidth="1.8" />
        </svg>
      </span>
    )
  }
  if (key.includes('react')) {
    return (
      <span className={box}>
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
    )
  }
  if (key.includes('tailwind')) {
    return (
      <span className={box}>
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
        </svg>
      </span>
    )
  }
  if (key.includes('javascript')) {
    return <span className={`${box} font-mono text-[10px] font-bold`}>JS</span>
  }
  if (key.includes('html')) {
    return <span className={`${box} font-mono text-[9px] font-bold`}>&lt;/&gt;</span>
  }
  if (key.includes('git')) {
    return (
      <span className={box}>
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
          <circle cx="7" cy="6" r="2.1" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17" cy="10" r="2.1" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="7" cy="18" r="2.1" stroke="currentColor" strokeWidth="1.9" />
          <path d="M7 8.1V15.9M7 13C7 10.5 10.5 10 14.9 10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </span>
    )
  }

  return <span className="w-2 h-2 rounded-full bg-primary-glow shrink-0" />
}
