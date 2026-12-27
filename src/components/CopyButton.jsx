import { useState, useRef, useEffect } from 'react'
import { Check, Copy, ArrowUpRight } from 'lucide-react'

export default function CopyButton({
  label,
  value,
  href,
  external = true,
  icon: Icon,
  copiedText,
}) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = value
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <div
      className={`group w-full rounded-2xl border transition-[border-color,background-color,box-shadow] duration-200 flex items-center justify-between gap-2 p-2.5 ${
        copied
          ? 'bg-status-success/10 border-status-success/50 shadow-[0_8px_24px_-12px_rgba(74,222,128,0.4)]'
          : 'glass-sub hover:border-primary-glow/55 hover:bg-white/[0.06]'
      }`}
    >
      <button
        type="button"
        onClick={handleCopy}
        className="flex-1 min-w-0 flex items-center justify-between gap-3 text-start px-1 py-0.5 cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
              copied
                ? 'bg-status-success/18 border-status-success/45 text-status-success'
                : 'bg-primary-glow/12 border-primary-glow/30 text-primary-glow group-hover:border-primary-glow/60'
            }`}
          >
            <Icon className="w-[18px] h-[18px]" />
          </span>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-text-muted mb-0.5">
              {label}
            </p>
            <p
              dir="ltr"
              className="text-xs sm:text-[13px] font-semibold text-text-main break-all sm:break-normal sm:truncate"
            >
              {value}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
            copied
              ? 'bg-status-success/18 text-status-success'
              : 'text-text-muted group-hover:text-primary-glow'
          }`}
        >
          {copied ? (
            <>
              <Check size={13} aria-hidden="true" />
              <span>{copiedText}</span>
            </>
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
        </span>
      </button>

      {href && (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          className="shrink-0 w-9 h-9 rounded-xl bg-navy-deep/75 border border-white/10 text-text-muted hover:text-text-main hover:border-primary-glow/55 flex items-center justify-center transition-colors"
        >
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}
