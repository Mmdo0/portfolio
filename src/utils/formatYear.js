export function getCopyrightYear(lang) {
  const now = new Date()
  if (lang === 'fa') {
    try {
      return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
        year: 'numeric',
      }).format(now)
    } catch {
      return String(now.getFullYear() - 621)
    }
  }
  return String(now.getFullYear())
}
