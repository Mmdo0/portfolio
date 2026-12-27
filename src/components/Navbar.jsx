import { useState, useEffect, useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { MmdsMark } from './icons/BrandIcons'
import useScrollSpy from '../hooks/useScrollSpy'

const HOME_SECTION_IDS = ['home', 'about', 'skills', 'dev', 'contact']
const VIDEO_SECTION_IDS = ['video-top', 'contact-video']

export default function Navbar({ currentLang, onChangeLang }) {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = location.pathname === '/'
  const isVideo = location.pathname === '/video'

  const homeActiveSection = useScrollSpy(HOME_SECTION_IDS, isHome, 180)
  const videoActiveSection = useScrollSpy(VIDEO_SECTION_IDS, isVideo, 220)

  const activeTabId = useMemo(() => {
    if (isVideo) {
      return videoActiveSection === 'contact-video' ? 'contact' : 'video'
    }
    if (isHome) {
      return homeActiveSection || 'home'
    }
    return 'home'
  }, [isHome, isVideo, homeActiveSection, videoActiveSection])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'about', label: t('nav.about') },
    { id: 'skills', label: t('nav.skills') },
    { id: 'dev', label: t('nav.portfolio_dev') },
    { id: 'video', label: t('nav.portfolio_video') },
    { id: 'contact', label: t('nav.contact') },
  ]

  const handleNavClick = (id) => {
    setMobileOpen(false)

    if (id === 'video') {
      if (isVideo) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        navigate('/video')
      }
      return
    }

    if (id === 'contact' && isVideo) {
      const contactEl = document.getElementById('contact-video')
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }

    if (id === 'home') {
      if (isHome) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        navigate('/')
      }
      return
    }

    if (isHome) {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  return (
    <header className="fixed top-3.5 inset-x-0 z-50 px-3 sm:px-4">
      <div className="max-w-5xl mx-auto">
        <nav
          aria-label="Primary"
          className="glass-capsule rounded-full px-3 sm:px-3.5 h-13 flex items-center justify-between gap-2"
        >
          {/* Compact Brand: ممدو | Mmdo */}
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
              setMobileOpen(false)
            }}
            className="inline-flex items-center gap-2 px-1 py-1 rounded-full shrink-0 group"
          >
            <MmdsMark className="w-7 h-7 transition-transform duration-200 group-hover:scale-105 shrink-0" />
            <span className="inline-flex items-center gap-1.5 leading-none">
              <span className="text-sm sm:text-[15px] font-extrabold text-text-main">
                ممدو
              </span>
              <span aria-hidden="true" className="text-white/25 font-light text-xs">
                |
              </span>
              <span
                dir="ltr"
                className="font-display text-xs sm:text-[13px] font-bold tracking-tight text-primary-glow"
              >
                Mmdo
              </span>
            </span>
          </Link>

          {/* Clean Compact Desktop Tabs */}
          <div className="hidden lg:flex items-center gap-0.5" role="tablist" aria-label="Sections">
            {navItems.map((item) => {
              const isActive = activeTabId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-1.5 min-h-[34px] rounded-full text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-text-main font-semibold'
                      : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 440, damping: 35 }
                      }
                      className="absolute inset-0 rounded-full bg-primary-glow/18 border border-primary-glow/45 glow-pill"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Language Switch + Mobile Toggle */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div
              dir="ltr"
              role="group"
              aria-label="Language"
              className="inline-flex items-center p-0.5 rounded-full bg-navy-deep/75 border border-white/12"
            >
              {[
                { code: 'fa', label: 'فا' },
                { code: 'en', label: 'EN' },
              ].map((option) => {
                const selected = currentLang === option.code
                return (
                  <button
                    key={option.code}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onChangeLang(option.code)}
                    className={`relative min-w-[32px] min-h-[28px] px-2 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                      selected
                        ? 'text-text-main'
                        : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="lang-switch-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.01 }
                            : { type: 'spring', stiffness: 460, damping: 36 }
                        }
                        className="absolute inset-0 rounded-full bg-primary-glow/24 border border-primary-glow/55"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? t('nav.menu_close') : t('nav.menu_open')}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-navy-deep/70 border border-white/14 text-text-main hover:border-primary-glow/50 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Full-width mobile menu (items >= 44px for touch target) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden mt-2 glass-capsule rounded-[20px] p-2.5"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeTabId === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full min-h-[44px] px-4 rounded-xl text-start text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                        isActive
                          ? 'bg-primary-glow/18 text-text-main border border-primary-glow/45'
                          : 'text-text-body hover:text-text-main hover:bg-white/[0.05] border border-transparent'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-primary-glow" />
                      )}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
