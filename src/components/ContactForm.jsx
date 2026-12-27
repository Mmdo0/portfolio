import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CheckCircle2, AlertCircle, Send, User, Mail, MessageSquare } from 'lucide-react'
import GlowButton from './ui/GlowButton'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactForm({ idPrefix = 'contact' }) {
  const { t } = useTranslation()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) {
      nextErrors.name = t('contact.error_name')
    }
    if (!formData.email.trim()) {
      nextErrors.email = t('contact.error_email')
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = t('contact.error_email_invalid')
    }
    if (!formData.message.trim()) {
      nextErrors.message = t('contact.error_message')
    }
    return nextErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (formData.botcheck.trim() !== '') return

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim()
    const formspreeEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim()

    const hasWeb3Forms =
      Boolean(web3FormsKey) && web3FormsKey !== 'your_web3forms_access_key_here'
    const hasFormspree = Boolean(formspreeEndpoint)

    if (!hasWeb3Forms && !hasFormspree) {
      setStatus('error')
      setStatusMessage(t('contact.error_config'))
      return
    }

    setStatus('sending')
    setStatusMessage('')

    try {
      let confirmed = false

      if (hasWeb3Forms) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New Portfolio Message from ${formData.name.trim()}`,
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            botcheck: false,
          }),
        })
        const data = await response.json()
        confirmed = response.ok && data?.success === true
      } else {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          }),
        })
        confirmed = response.ok
      }

      if (confirmed) {
        setStatus('success')
        setStatusMessage(t('contact.success'))
        setFormData({ name: '', email: '', message: '', botcheck: '' })
      } else {
        setStatus('error')
        setStatusMessage(t('contact.error_submit'))
      }
    } catch {
      setStatus('error')
      setStatusMessage(t('contact.error_submit'))
    }
  }

  const nameId = `${idPrefix}-name`
  const emailId = `${idPrefix}-email`
  const messageId = `${idPrefix}-message`

  const inputWrap =
    'relative flex items-center rounded-xl bg-white/[0.03] border transition-[border-color,background-color,box-shadow] duration-200 focus-within:bg-white/[0.05] focus-within:border-primary-glow/75 focus-within:shadow-[0_0_0_3px_rgba(122,184,255,0.12)]'

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-botcheck`}>Leave this field empty</label>
        <input
          id={`${idPrefix}-botcheck`}
          type="text"
          name="botcheck"
          value={formData.botcheck}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={nameId} className="block text-xs font-semibold text-text-body mb-1.5">
            {t('contact.form_name')}
          </label>
          <div className={`${inputWrap} ${errors.name ? 'border-status-error' : 'border-white/14'}`}>
            <User size={15} className="ms-3.5 text-text-muted shrink-0" aria-hidden="true" />
            <input
              id={nameId}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t('contact.form_name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${nameId}-error` : undefined}
              className="w-full bg-transparent px-3 py-2.5 text-sm text-text-main placeholder:text-text-muted/65 focus:outline-none"
            />
          </div>
          {errors.name && (
            <p id={`${nameId}-error`} className="mt-1.5 text-xs text-status-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={emailId} className="block text-xs font-semibold text-text-body mb-1.5">
            {t('contact.form_email')}
          </label>
          <div className={`${inputWrap} ${errors.email ? 'border-status-error' : 'border-white/14'}`}>
            <Mail size={15} className="ms-3.5 text-text-muted shrink-0" aria-hidden="true" />
            <input
              id={emailId}
              type="email"
              name="email"
              dir="ltr"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
              className="w-full bg-transparent px-3 py-2.5 text-sm text-text-main placeholder:text-text-muted/65 focus:outline-none"
            />
          </div>
          {errors.email && (
            <p id={`${emailId}-error`} className="mt-1.5 text-xs text-status-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={messageId} className="block text-xs font-semibold text-text-body mb-1.5">
          {t('contact.form_message')}
        </label>
        <div
          className={`relative flex items-start rounded-xl bg-white/[0.03] border transition-[border-color,background-color,box-shadow] duration-200 focus-within:bg-white/[0.05] focus-within:border-primary-glow/75 focus-within:shadow-[0_0_0_3px_rgba(122,184,255,0.12)] ${
            errors.message ? 'border-status-error' : 'border-white/14'
          }`}
        >
          <MessageSquare size={15} className="ms-3.5 mt-3 text-text-muted shrink-0" aria-hidden="true" />
          <textarea
            id={messageId}
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder={t('contact.form_message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${messageId}-error` : undefined}
            className="w-full bg-transparent px-3 py-2.5 text-sm text-text-main placeholder:text-text-muted/65 focus:outline-none resize-y min-h-[116px]"
          />
        </div>
        {errors.message && (
          <p id={`${messageId}-error`} className="mt-1.5 text-xs text-status-error">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'success' && statusMessage && (
        <div
          role="status"
          className="flex items-start gap-2 p-3 rounded-xl bg-status-success/12 border border-status-success/40 text-status-success text-xs sm:text-sm font-medium"
        >
          <CheckCircle2 size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {status === 'error' && statusMessage && (
        <div
          role="alert"
          className="flex items-start gap-2 p-3 rounded-xl bg-status-error/12 border border-status-error/40 text-status-error text-xs sm:text-sm font-medium"
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="pt-1 flex justify-end">
        <GlowButton
          type="submit"
          variant="primary"
          disabled={status === 'sending'}
          className="w-full sm:w-auto sm:min-w-[180px]"
        >
          {status === 'sending' ? (
            <>
              <span
                aria-hidden="true"
                className="w-3.5 h-3.5 border-2 border-navy-deep/30 border-t-navy-deep rounded-full animate-spin"
              />
              <span>{t('contact.form_sending')}</span>
            </>
          ) : (
            <>
              <Send size={14} aria-hidden="true" />
              <span>{t('contact.form_send')}</span>
            </>
          )}
        </GlowButton>
      </div>
    </form>
  )
}
