import { useTranslation } from 'react-i18next'
import { ExternalLink, Clock } from 'lucide-react'
import TiltCard from './ui/TiltCard'
import GlowButton from './ui/GlowButton'
import { ProjectVisual } from './visuals/ProjectThumbnails'

export default function ProjectCard({ project }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'en' ? 'en' : 'fa'

  const title = project.title?.[lang] || project.title?.fa || ''
  const description = project.description?.[lang] || project.description?.fa || ''
  const isComingSoon = !project.liveUrl || project.liveUrl === '#'

  return (
    <TiltCard accent="code" contentClassName="p-4 sm:p-5">
      <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
        <ProjectVisual projectId={project.id} />
      </div>

      <h3 className="text-[15px] sm:text-base font-extrabold text-text-main mb-2 line-clamp-2 leading-snug transition-transform duration-300 group-hover:-translate-y-0.5">
        {title}
      </h3>

      <p className="text-xs sm:text-[13px] text-text-body leading-[1.8] mb-4 flex-1">
        {description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5" dir="ltr">
        {project.tech.map((item) => (
          <span
            key={item}
            className="px-2 py-0.5 rounded-md bg-navy-deep/85 border border-primary-glow/22 text-[11px] font-medium text-text-body"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-1">
        {isComingSoon ? (
          <GlowButton disabled size="sm" className="w-full">
            <Clock size={14} aria-hidden="true" />
            <span>{t('portfolio_dev.coming_soon')}</span>
          </GlowButton>
        ) : (
          <GlowButton
            variant="code"
            size="sm"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <span>{t('portfolio_dev.live_demo')}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </GlowButton>
        )}
      </div>
    </TiltCard>
  )
}
