import { useTranslation } from 'react-i18next'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './ui/Reveal'

export default function PortfolioDev() {
  const { t } = useTranslation()

  return (
    <section id="dev" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <Reveal>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-primary-glow tracking-wide">
              {t('separator.text')}
            </p>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-2 h-2 rotate-45 rounded-[1px] bg-primary-glow shadow-[0_0_10px_#7AB8FF] shrink-0"
              />
              <h2 className="text-xl sm:text-2xl font-extrabold text-text-main">
                {t('portfolio_dev.title')}
              </h2>
              <span
                aria-hidden="true"
                className="hidden sm:block flex-1 h-[1px] bg-gradient-to-r from-primary-glow/30 via-white/10 to-transparent"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
