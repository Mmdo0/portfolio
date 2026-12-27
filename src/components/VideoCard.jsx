import { useTranslation } from 'react-i18next'
import { Play } from 'lucide-react'
import TiltCard from './ui/TiltCard'
import useDominantColor from '../hooks/useDominantColor'

export default function VideoCard({ video, onPlay }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'en' ? 'en' : 'fa'
  const dominantGlow = useDominantColor(video.thumbnail)

  const title = video.title?.[lang] || video.title?.fa || ''
  const description = video.description?.[lang] || video.description?.fa || ''

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onPlay(video)
    }
  }

  return (
    <TiltCard
      accent="motion"
      glowColor={dominantGlow}
      ambientGlow
      onClick={() => onPlay(video)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${t('portfolio_video.play')}: ${title}`}
      contentClassName="p-3.5 cursor-pointer"
    >
      <div className="relative aspect-video w-full rounded-[14px] overflow-hidden bg-navy-deep border border-white/12 mb-3.5">
        <img
          src={video.thumbnail}
          alt={title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-bg/85 via-navy-bg/15 to-transparent"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="glass-capsule w-11 h-11 rounded-full border-primary-glow/55 text-text-main flex items-center justify-center shadow-[0_8px_22px_rgba(0,0,0,0.8)] transition-transform duration-200 group-hover:scale-110 group-hover:bg-primary-glow group-hover:text-navy-deep">
            <Play size={18} className="fill-current ms-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 px-0.5 pb-0.5">
        <span className="self-start px-2 py-0.5 rounded-md bg-navy-deep/80 border border-primary-glow/28 text-[11px] font-semibold text-primary-glow mb-2">
          {t(`categories.${video.category}`)}
        </span>

        <h3 className="text-sm sm:text-[15px] font-extrabold text-text-main line-clamp-2 leading-snug mb-1 transition-transform duration-300 group-hover:-translate-y-0.5">
          {title}
        </h3>

        {description && (
          <p className="text-xs sm:text-[13px] text-text-muted leading-relaxed line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </TiltCard>
  )
}
