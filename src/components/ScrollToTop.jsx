import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash, state } = useLocation()

  useEffect(() => {
    const targetId = state?.scrollTo || (hash ? hash.slice(1) : '')

    if (targetId) {
      let attempts = 0
      let rafId = 0

      const tryScroll = () => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        attempts += 1
        if (attempts < 12) {
          rafId = window.requestAnimationFrame(tryScroll)
        }
      }

      rafId = window.requestAnimationFrame(tryScroll)
      return () => window.cancelAnimationFrame(rafId)
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash, state])

  return null
}
