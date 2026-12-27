import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Film, Mail } from 'lucide-react'
import GlowButton from './ui/GlowButton'
import HeroScene3D from './HeroScene3D'

export default function Hero() {
  const { t } = useTranslation()
  const prefersReducedMotion = useReducedMotion()

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.62,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        }

  return (
    <section
      id="home"
      className="relative scroll-mt-24 min-h-[calc(100vh-0.5rem)] flex flex-col justify-center pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-28 lg:pb-20 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
        {/* Start side: Centered Hero Copy & CTAs */}
        <div className="lg:col-span-6 text-start space-y-5 pt-4 lg:pt-6">
          <motion.div
            {...reveal(0)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-surface/90 border border-primary-glow/30"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-primary-glow animate-glow-breathe"
            />
            <span
              dir="ltr"
              className="font-mono text-[11px] sm:text-xs font-semibold tracking-tight text-text-body"
            >
              <span className="text-accent-code">&lt;Code</span>{' '}
              <span className="text-text-muted">&amp;</span>{' '}
              <span className="text-text-main">Motion /&gt;</span>
            </span>
          </motion.div>

          <motion.div {...reveal(0.08)} className="space-y-2.5">
            <p className="text-sm sm:text-base text-text-muted font-medium">
              {t('hero.greeting')}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-text-main leading-[1.18]">
              {t('hero.name')}
            </h1>
            <p className="text-base sm:text-[17px] font-semibold text-primary-glow leading-snug pt-0.5">
              {t('hero.title')}
            </p>
          </motion.div>

          <motion.p
            {...reveal(0.16)}
            className="text-sm sm:text-[15px] text-text-body leading-[1.9] max-w-lg"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            {...reveal(0.24)}
            className="flex flex-wrap items-center gap-2.5 pt-2"
          >
            <div className="relative">
              <span
                aria-hidden="true"
                className="animate-glow-breathe pointer-events-none absolute -inset-1 rounded-2xl bg-primary-glow/35 blur-md"
              />
              <GlowButton
                variant="primary"
                onClick={() => scrollToSection('dev')}
                className="relative"
              >
                <span>{t('hero.cta_work')}</span>
                <ArrowDown size={15} aria-hidden="true" />
              </GlowButton>
            </div>

            <GlowButton variant="motion" to="/video">
              <Film size={15} aria-hidden="true" />
              <span>{t('hero.cta_video')}</span>
            </GlowButton>

            <GlowButton
              variant="secondary"
              onClick={() => scrollToSection('contact')}
            >
              <Mail size={15} aria-hidden="true" />
              <span>{t('hero.cta_contact')}</span>
            </GlowButton>
          </motion.div>
        </div>

        {/* End side: Always-Alive, Zero-Blur 3D Studio Composition */}
        <motion.div {...reveal(0.14)} className="lg:col-span-6">
          <HeroScene3D />
        </motion.div>
      </div>

      {/* Bottom scroll cue with mouse icon & "اسکرول کنید" / "Scroll Down" */}
      <button
        type="button"
        onClick={() => scrollToSection('what-i-do')}
        aria-label={t('hero.scroll_down')}
        className="hidden sm:inline-flex items-center gap-2.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-text-muted/80 hover:text-primary-glow transition-colors cursor-pointer group"
      >
        <span className="w-5 h-8 rounded-full border border-white/25 group-hover:border-primary-glow/70 flex items-start justify-center p-1 transition-colors">
          <span className="animate-scroll-cue w-1 h-2 rounded-full bg-primary-glow" />
        </span>
        <span className="text-[11px] font-medium tracking-wide">
          {t('hero.scroll_down')}
        </span>
      </button>
    </section>
  )
}
