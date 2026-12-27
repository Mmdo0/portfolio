import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Download } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact'
import { getCopyrightYear } from '../utils/formatYear'
import {
  MmdsMark,
  TelegramIcon,
  InstagramIcon,
  GitHubIcon,
  EmailIcon,
} from './icons/BrandIcons'
import GlowButton from './ui/GlowButton'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const [hasCv, setHasCv] = useState(false)

  useEffect(() => {
    let active = true
    const cvUrl = `${import.meta.env.BASE_URL}cv.pdf`

    fetch(cvUrl, { method: 'HEAD' })
      .then((res) => {
        if (!active) return
        const contentType = res.headers.get('content-type') || ''
        if (res.ok && contentType.toLowerCase().includes('pdf')) {
          setHasCv(true)
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  const currentYear = getCopyrightYear(i18n.language)

  const socialLinks = [
    { label: 'Telegram', href: CONTACT_INFO.telegramHref, icon: TelegramIcon, external: true },
    { label: 'Instagram', href: CONTACT_INFO.instagramHref, icon: InstagramIcon, external: true },
    { label: 'GitHub', href: CONTACT_INFO.githubHref, icon: GitHubIcon, external: true },
    { label: 'Email', href: CONTACT_INFO.emailHref, icon: EmailIcon, external: false },
  ]

  return (
    <footer className="relative mt-6 py-7 px-4 sm:px-6 bg-navy-deep/65 backdrop-blur-md border-t border-white/10">
      <span
        aria-hidden="true"
        className="studio-rim-line pointer-events-none absolute top-0 inset-x-10 h-[1px] opacity-60"
      />

      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-start">
          <div className="inline-flex items-center gap-2">
            <MmdsMark className="w-6 h-6 shrink-0" />
            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
              <span className="text-text-main">ممدو</span>
              <span aria-hidden="true" className="text-white/25">|</span>
              <span dir="ltr" className="font-display text-primary-glow">Mmdo</span>
            </span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline text-white/20">·</span>
          <p className="text-xs text-text-muted">
            {t('footer.copyright', { year: currentYear })}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {hasCv && (
            <GlowButton
              variant="secondary"
              size="sm"
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              download
            >
              <Download size={14} aria-hidden="true" />
              <span>{t('footer.download_cv')}</span>
            </GlowButton>
          )}

          <div className="flex items-center gap-2">
            {socialLinks.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="glass-sub w-9 h-9 rounded-full text-text-muted hover:text-primary-glow hover:border-primary-glow/55 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
