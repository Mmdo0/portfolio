import { useTranslation } from 'react-i18next'
import { CONTACT_INFO } from '../data/contact'
import GlassPanel from './ui/GlassPanel'
import Reveal from './ui/Reveal'
import CopyButton from './CopyButton'
import ContactForm from './ContactForm'
import { EmailIcon, TelegramIcon, InstagramIcon } from './icons/BrandIcons'

export default function Contact({ sectionId = 'contact' }) {
  const { t } = useTranslation()

  return (
    <section
      id={sectionId}
      className="relative isolate scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6"
    >
      {/* Soft breathing pale-blue backdrop aura behind contact card */}
      <div
        aria-hidden="true"
        className="animate-glow-breathe-slow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,720px)] h-56 rounded-full blur-[95px] -z-10"
        style={{
          background:
            'radial-gradient(ellipse, rgba(122,184,255,0.28) 0%, transparent 72%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <Reveal>
          <GlassPanel className="p-5 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
              {/* Start column: Heading + Full-width Direct Contact Cards */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rotate-45 rounded-[1px] bg-primary-glow shadow-[0_0_10px_#7AB8FF] shrink-0"
                    />
                    <h2 className="text-xl sm:text-2xl font-extrabold text-text-main">
                      {t('contact.title')}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {t('hero.title')}
                  </p>
                </div>

                {/* Stacked channel cards so full email never gets cut off */}
                <div className="space-y-3">
                  <CopyButton
                    label={t('contact.email')}
                    value={CONTACT_INFO.email}
                    href={CONTACT_INFO.emailHref}
                    external={false}
                    icon={EmailIcon}
                    copiedText={t('contact.copied')}
                  />
                  <CopyButton
                    label={t('contact.telegram')}
                    value={CONTACT_INFO.telegramHandle}
                    href={CONTACT_INFO.telegramHref}
                    icon={TelegramIcon}
                    copiedText={t('contact.copied')}
                  />
                  <CopyButton
                    label={t('contact.instagram')}
                    value={CONTACT_INFO.instagramHandle}
                    href={CONTACT_INFO.instagramHref}
                    icon={InstagramIcon}
                    copiedText={t('contact.copied')}
                  />
                </div>
              </div>

              {/* End column: Elevated Inner Glass Form Panel */}
              <div className="lg:col-span-7">
                <div className="relative h-full rounded-2xl bg-navy-deep/55 border border-white/10 p-4 sm:p-6 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="studio-rim-line pointer-events-none absolute top-0 inset-x-8 h-[1px] opacity-55"
                  />
                  <ContactForm idPrefix={sectionId} />
                </div>
              </div>
            </div>
          </GlassPanel>
        </Reveal>
      </div>
    </section>
  )
}
