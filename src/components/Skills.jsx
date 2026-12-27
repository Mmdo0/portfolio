import { useTranslation } from 'react-i18next'
import { Code2, Film } from 'lucide-react'
import GlassPanel from './ui/GlassPanel'
import Reveal from './ui/Reveal'
import { SkillIcon } from './visuals/SkillIcons'

export default function Skills() {
  const { t } = useTranslation()

  const devSkills = t('skills.items_dev', { returnObjects: true })
  const videoSkills = t('skills.items_video', { returnObjects: true })

  return (
    <section id="skills" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <Reveal>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-2 h-2 rotate-45 rounded-[1px] bg-primary-glow shadow-[0_0_10px_#7AB8FF] shrink-0"
            />
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-main">
              {t('skills.title')}
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block flex-1 h-[1px] bg-gradient-to-r from-primary-glow/30 via-white/10 to-transparent"
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          <Reveal delay={0.04} className="h-full">
            <GlassPanel className="p-5 sm:p-6 h-full flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-primary-glow/12 border border-primary-glow/32 text-primary-glow flex items-center justify-center shrink-0">
                    <Code2 size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-text-main">
                    {t('skills.dev')}
                  </h3>
                </div>
                <span dir="ltr" className="font-mono text-[11px] text-text-muted">
                  &lt;/&gt;
                </span>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label={t('skills.dev')}>
                {Array.isArray(devSkills) &&
                  devSkills.map((skill) => (
                    <li
                      key={skill}
                      dir="ltr"
                      className="inline-flex items-center gap-2 ps-1.5 pe-3 py-1.5 rounded-xl bg-navy-deep/75 border border-white/12 text-xs sm:text-[13px] font-semibold text-text-main transition-colors hover:border-primary-glow/55"
                    >
                      <SkillIcon name={skill} />
                      <span>{skill}</span>
                    </li>
                  ))}
              </ul>
            </GlassPanel>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <GlassPanel className="p-5 sm:p-6 h-full flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-primary-glow/12 border border-primary-glow/32 text-primary-glow flex items-center justify-center shrink-0">
                    <Film size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-text-main">
                    {t('skills.video')}
                  </h3>
                </div>
                <span dir="ltr" className="font-mono text-[11px] text-text-muted">
                  24FPS
                </span>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label={t('skills.video')}>
                {Array.isArray(videoSkills) &&
                  videoSkills.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 ps-1.5 pe-3 py-1.5 rounded-xl bg-navy-deep/75 border border-white/12 text-xs sm:text-[13px] font-semibold text-text-main transition-colors hover:border-primary-glow/55"
                    >
                      <SkillIcon name={skill} />
                      <span>{skill}</span>
                    </li>
                  ))}
              </ul>
            </GlassPanel>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
