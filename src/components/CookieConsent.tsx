import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getAnalyticsConsent, saveAnalyticsConsent } from '../lib/privacyConsent'

function CookieConsent() {
  const [visible, setVisible] = useState(() => getAnalyticsConsent() === null)

  useEffect(() => {
    const openSettings = () => setVisible(true)
    window.addEventListener('open-cookie-settings', openSettings)
    return () => window.removeEventListener('open-cookie-settings', openSettings)
  }, [])

  if (!visible) return null

  const choose = (analytics: boolean) => {
    saveAnalyticsConsent(analytics)
    setVisible(false)
  }

  return (
    <aside
      aria-label="Cookie and analytics preferences"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl border border-stone-600 bg-retro-black p-5 text-white shadow-2xl sm:inset-x-6 sm:p-6"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
    >
      <h2 id="cookie-consent-title" className="text-lg font-semibold">
        Your privacy choices
      </h2>
      <p className="mt-2 text-sm leading-6 text-stone-300">
        When configured, Google Analytics 4 will receive usage data such as pages
        viewed and browser or device details. Analytics loads only if you allow
        it. You can change your choice at any time in Cookie settings.{' '}
        <Link className="underline underline-offset-4" to="/privacy-policy">
          Read the privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          className="rounded-full border border-stone-500 px-5 py-2.5 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => choose(false)}
          type="button"
        >
          Reject analytics
        </button>
        <button
          className="rounded-full border border-stone-500 px-5 py-2.5 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => choose(true)}
          type="button"
        >
          Allow analytics
        </button>
      </div>
    </aside>
  )
}

export default CookieConsent
