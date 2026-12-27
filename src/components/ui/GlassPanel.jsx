export default function GlassPanel({
  as = 'div',
  className = '',
  children,
  ...rest
}) {
  const Component = as
  return (
    <Component
      className={`glass-panel rounded-[20px] overflow-hidden ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="glass-diagonal-sheen pointer-events-none absolute inset-0"
      />
      <span
        aria-hidden="true"
        className="studio-rim-line pointer-events-none absolute top-0 inset-x-6 h-[1px] opacity-80"
      />
      <span
        aria-hidden="true"
        className="animate-rim-travel pointer-events-none absolute top-0 start-0 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-primary-glow/85 to-transparent"
      />
      <div className="relative z-10">{children}</div>
    </Component>
  )
}
