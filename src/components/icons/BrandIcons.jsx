export function MmdsMark({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mmdo-ice-stroke" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="55%" stopColor="#7AB8FF" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="mmdo-dark-bg" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E2634" />
          <stop offset="100%" stopColor="#090B0E" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" fill="url(#mmdo-dark-bg)" stroke="url(#mmdo-ice-stroke)" strokeWidth="1.6" />
      <path d="M10 27.5V12.5h4.2l5.8 9.6 5.8-9.6H30v15h-3.6v-8.8l-5.1 8.1h-2.6l-5.1-8.1v8.8H10z" fill="#F3F6FA" />
      <circle cx="31.5" cy="9.5" r="2" fill="#7AB8FF" />
    </svg>
  )
}

export function TelegramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M21.4 4.3c.3-1.2-.8-2.2-1.9-1.7L2.8 9.2c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.2c.3 1 1.6 1.3 2.3.5l2.5-2.6 4.5 3.3c1 .7 2.3.1 2.5-1.1l2.6-14.2zM9.7 13.7l8.2-6.1-6.5 7.5-.3 2.7-1.4-4.1z" fill="currentColor" />
    </svg>
  )
}

export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.5" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  )
}

export function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.36 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.24C22 6.58 17.52 2 12 2z" fill="currentColor" />
    </svg>
  )
}

export function EmailIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="3.2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M4.2 6.5L11.1 12a1.4 1.4 0 0 0 1.8 0l6.9-5.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
