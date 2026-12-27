import { useTranslation } from 'react-i18next'
import { Code2, Film } from 'lucide-react'
import TiltCard from './ui/TiltCard'
import Reveal from './ui/Reveal'
import { DevCraftVisual, MotionCraftVisual } from './visuals/WhatIDoVisuals'

export default function WhatIDo() {
  const { t } = useTranslation()

  const cards = [
    {
      key: 'code',
      accent: 'code',
      icon: Code2,
      visual: DevCraftVisual,
      title: t('what_i_do.dev_title'),
      desc: t('what_i_do.dev_desc'),
    },
    {
      key: 'motion',
      accent: 'motion',
      icon: Film,
      visual: MotionCraftVisual,
      title: t('what_i_do.video_title'),
      desc: t('what_i_do.video_desc'),
    },
  ]

  return (
    <section
      id="what-i-do"
      className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <Reveal>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-2 h-2 rotate-45 rounded-[1px] bg-primary-glow shadow-[0_0_10px_#7AB8FF] shrink-0"
            />
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-main">
              {t('what_i_do.title')}
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block flex-1 h-[1px] bg-gradient-to-r from-primary-glow/30 via-white/10 to-transparent"
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {cards.map((card, idx) => {
            const Icon = card.icon
            const Visual = card.visual
            return (
              <Reveal key={card.key} delay={idx * 0.08} className="h-full">
                <TiltCard accent={card.accent} contentClassName="p-5 sm:p-6">
                  <Visual />

                  <div className="flex items-center gap-3 mb-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div className="w-9 h-9 rounded-xl bg-primary-glow/12 border border-primary-glow/35 text-primary-glow flex items-center justify-center shrink-0">
                      <Icon size={18} aria-hidden="true" />
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-text-main line-clamp-2">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-text-body leading-[1.85] text-sm">
                    {card.desc}
                  </p>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
