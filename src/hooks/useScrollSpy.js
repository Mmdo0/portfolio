import { useState, useEffect } from 'react'

export default function useScrollSpy(sectionIds, enabled = true, offset = 180) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '')

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) return

    let ticking = false

    const computeActive = () => {
      const scrollPosition = window.scrollY + offset
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60

      if (nearBottom) {
        const lastExisting = [...sectionIds]
          .reverse()
          .find((id) => document.getElementById(id))
        if (lastExisting) {
          setActiveId(lastExisting)
          return
        }
      }

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= scrollPosition) {
          current = id
        }
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          computeActive()
          ticking = false
        })
        ticking = true
      }
    }

    const rafId = window.requestAnimationFrame(computeActive)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionIds, enabled, offset])

  return activeId
}
