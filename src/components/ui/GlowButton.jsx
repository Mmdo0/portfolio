import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'group relative overflow-hidden bg-gradient-to-r from-[#5BA4FF] via-[#7AB8FF] to-[#68AEFF] text-navy-deep border border-[#B8DCFF]/60 font-bold glow-primary hover:glow-primary-strong hover:brightness-105 active:scale-[0.98]',
  motion:
    'bg-slate-raised/85 text-text-main border border-primary-glow/35 hover:bg-slate-raised hover:border-primary-glow/70 hover:shadow-[0_10px_24px_-10px_rgba(122,184,255,0.38)] active:scale-[0.98]',
  code:
    'bg-primary-glow/12 text-accent-code border border-primary-glow/38 hover:bg-primary-glow/20 hover:border-primary-glow/75 active:scale-[0.98]',
  secondary:
    'bg-navy-surface/80 text-text-body border border-white/14 hover:text-text-main hover:bg-slate-raised hover:border-primary-glow/45 active:scale-[0.98]',
  disabled:
    'bg-navy-surface/45 text-text-muted/70 border border-white/10 cursor-not-allowed',
}

const SIZE_CLASSES = {
  md: 'min-h-[40px] px-4.5 py-2 text-[13px] sm:text-sm',
  sm: 'min-h-[34px] px-3.5 py-1.5 text-xs',
}

export default function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  disabled = false,
  className = '',
  type = 'button',
  onClick,
  ...rest
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[transform,opacity,background-color,border-color,box-shadow,filter] duration-200 select-none cursor-pointer'

  const resolvedVariant = disabled
    ? VARIANT_CLASSES.disabled
    : VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const resolvedSize = SIZE_CLASSES[size] || SIZE_CLASSES.md
  const combined = `${baseClasses} ${resolvedSize} ${resolvedVariant} ${className}`

  const innerContent = (
    <>
      {variant === 'primary' && !disabled && (
        <span
          aria-hidden="true"
          className="btn-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  )

  if (to && !disabled) {
    return (
      <Link to={to} className={combined} onClick={onClick} {...rest}>
        {innerContent}
      </Link>
    )
  }

  if (href && !disabled) {
    return (
      <a href={href} className={combined} onClick={onClick} {...rest}>
        {innerContent}
      </a>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combined}
      {...rest}
    >
      {innerContent}
    </button>
  )
}
