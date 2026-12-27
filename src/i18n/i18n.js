import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import fa from './fa.json'

export const LANG_STORAGE_KEY = 'mmds-lang'

export function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'en' || saved === 'fa') return saved
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return 'fa'
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fa: { translation: fa },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'fa',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
