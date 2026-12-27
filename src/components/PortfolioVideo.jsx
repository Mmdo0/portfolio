import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import videos, { VIDEO_CATEGORIES } from '../data/videos'
import SlidingTabs from './ui/SlidingTabs'
import VideoCard from './VideoCard'
import VideoModal from './VideoModal'

export default function PortfolioVideo() {
  const { t } = useTranslation()
  const prefersReducedMotion = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedVideo, setSelectedVideo] = useState(null)

  const tabItems = useMemo(() => {
    return VIDEO_CATEGORIES.map((category) => {
      const count =
        category === 'all'
          ? videos.length
          : videos.filter((v) => v.category === category).length
      return {
        id: category,
        label: t(`categories.${category}`),
        count,
      }
    })
  }, [t])

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'all') return videos
    return videos.filter((v) => v.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="video-top"
      className="scroll-mt-24 pt-24 pb-12 sm:pt-28 sm:pb-14 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-surface/90 border border-primary-glow/30 text-[11px] font-semibold text-primary-glow">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-glow" />
            <span dir="ltr">Motion &amp; Video Archive</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text-main leading-tight">
            {t('portfolio_video.title')}
          </h1>
          <p className="text-sm sm:text-[15px] text-text-body leading-[1.85]">
            {t('videoPage.subtitle')}
          </p>
        </div>

        <div className="flex justify-start">
          <SlidingTabs
            items={tabItems}
            activeId={activeCategory}
            onSelect={(item) => setActiveCategory(item.id)}
            layoutId="video-category-pill"
            scrollable
            ariaLabel={t('portfolio_video.title')}
          />
        </div>

        {filteredVideos.length > 0 ? (
          <motion.div
            layout={!prefersReducedMotion}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredVideos.map((video) => (
                <motion.div
                  key={video.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <VideoCard video={video} onPlay={setSelectedVideo} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="text-sm text-text-muted py-10">{t('portfolio_video.empty')}</p>
        )}
      </div>

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  )
}
