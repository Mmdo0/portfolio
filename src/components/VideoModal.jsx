import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function VideoModal({ video, onClose }) {
  const { t, i18n } = useTranslation()
  const prefersReducedMotion = useReducedMotion()
  const closeButtonRef = useRef(null)
  const lang = i18n.language === 'en' ? 'en' : 'fa'

  useEffect(() => {
    if (!video) return

    const previousOverflow = document.body.style.overflow
    const previousActive = document.activeElement
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 30)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previousActive && typeof previousActive.focus === 'function') {
        previousActive.focus()
      }
    }
  }, [video, onClose])

  const title = video ? video.title?.[lang] || video.title?.fa || '' : ''
  const description = video ? video.description?.[lang] || video.description?.fa || '' : ''

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-[20px] w-full max-w-3xl overflow-hidden border-primary-glow/30"
          >
            <div className="flex items-start justify-between gap-4 px-4 sm:px-5 py-3.5 border-b border-white/10">
              <div className="min-w-0">
                <h3
                  id="video-modal-title"
                  className="text-sm sm:text-base font-bold text-text-main line-clamp-2"
                >
                  {title}
                </h3>
                {description && (
                  <p className="text-xs text-text-muted mt-0.5">{description}</p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t('portfolio_video.close')}
                className="shrink-0 w-9 h-9 rounded-full bg-navy-surface border border-white/14 text-text-main hover:border-primary-glow/55 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="bg-black aspect-video w-full">
              <video
                key={video.id}
                src={video.videoUrl}
                poster={video.thumbnail}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
