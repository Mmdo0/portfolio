import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LANG_STORAGE_KEY, getInitialLanguage } from './i18n/i18n'
import Layout from './Layout'
import HomePage from './pages/HomePage'
import VideoPage from './pages/VideoPage'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const { i18n } = useTranslation()
  const [lang, setLang] = useState(getInitialLanguage)

  useEffect(() => {
    const dir = lang === 'fa' ? 'rtl' : 'ltr'
    document.documentElement.dir = dir
    document.documentElement.lang = lang

    if (i18n.language !== lang) {
      i18n.changeLanguage(lang)
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // Ignore storage write errors
    }
  }, [lang, i18n])

  const handleChangeLang = (nextLang) => {
    if (nextLang !== 'fa' && nextLang !== 'en') return
    setLang(nextLang)
  }

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          element={
            <Layout currentLang={lang} onChangeLang={handleChangeLang} />
          }
        >
          <Route path="/" element={<HomePage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}
