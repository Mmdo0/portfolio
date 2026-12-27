import { useState, useEffect } from 'react'

const FALLBACK_GLOW = 'rgba(122, 184, 255, 0.28)'

export default function useDominantColor(imageUrl) {
  const [color, setColor] = useState(FALLBACK_GLOW)

  useEffect(() => {
    if (!imageUrl) return

    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'

    const handleLoad = () => {
      if (cancelled) return
      try {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) {
          setColor(FALLBACK_GLOW)
          return
        }

        canvas.width = 12
        canvas.height = 12
        ctx.drawImage(img, 0, 0, 12, 12)
        const { data } = ctx.getImageData(0, 0, 12, 12)

        let r = 0
        let g = 0
        let b = 0
        let count = 0

        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 128) continue
          r += data[i]
          g += data[i + 1]
          b += data[i + 2]
          count += 1
        }

        if (count === 0) {
          setColor(FALLBACK_GLOW)
          return
        }

        r = Math.round(r / count)
        g = Math.round(g / count)
        b = Math.round(b / count)

        const brightness = (r * 299 + g * 587 + b * 114) / 1000
        if (brightness < 45) {
          setColor(FALLBACK_GLOW)
          return
        }

        setColor(`rgba(${r}, ${g}, ${b}, 0.28)`)
      } catch {
        setColor(FALLBACK_GLOW)
      }
    }

    const handleError = () => {
      if (!cancelled) setColor(FALLBACK_GLOW)
    }

    img.addEventListener('load', handleLoad)
    img.addEventListener('error', handleError)
    img.src = imageUrl

    return () => {
      cancelled = true
      img.removeEventListener('load', handleLoad)
      img.removeEventListener('error', handleError)
    }
  }, [imageUrl])

  return color
}
