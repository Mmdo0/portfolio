import { useTranslation } from 'react-i18next'
import GlassPanel from './ui/GlassPanel'
import Reveal from './ui/Reveal'
import AboutVisual from './visuals/AboutVisual'

export default function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <GlassPanel className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3.5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rotate-45 rounded-[1px] bg-primary-glow shadow-[0_0_10px_#7AB8FF] shrink-0"
                  />
                  <h2 className="text-xl sm:text-2xl font-extrabold text-text-main">
                    {t('about.title')}
                  </h2>
                </div>

                <p className="text-sm sm:text-[15px] text-text-body leading-[1.95]">
                  {t('about.content')}
                </p>
              </div>

              <div
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className="lg:col-span-5 select-none [&_img]:pointer-events-none [&_img]:select-none"
              >
                <AboutVisual />
              </div>
            </div>
          </GlassPanel>
        </Reveal>
      </div>
    </section>
  )
}