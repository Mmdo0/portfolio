import { motion, useReducedMotion } from 'framer-motion'

export default function SlidingTabs({
  items,
  activeId,
  onSelect,
  layoutId = 'sliding-pill',
  scrollable = false,
  className = '',
  ariaLabel = 'Tabs',
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1 p-1 rounded-full glass-capsule ${
        scrollable
          ? 'max-w-full overflow-x-auto no-scrollbar flex-nowrap'
          : 'flex-wrap'
      } ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(item)}
            className={`relative shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[34px] px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
              isActive
                ? 'text-text-main'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 420, damping: 34 }
                }
                className="absolute inset-0 rounded-full bg-primary-glow/20 border border-primary-glow/55 glow-pill"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span
                  className={`inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full text-[11px] font-bold ${
                    isActive
                      ? 'bg-primary-glow/30 text-text-main'
                      : 'bg-white/[0.06] text-text-muted'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
