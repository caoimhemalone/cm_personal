import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { disableGoogleAnalytics, trackPageView } from '../lib/googleAnalytics'
import { getAnalyticsConsent } from '../lib/privacyConsent'

function GoogleAnalytics() {
  const location = useLocation()
  const lastTrackedPage = useRef<string | null>(null)
  const [allowed, setAllowed] = useState(() => getAnalyticsConsent() === true)

  useEffect(() => {
    if (getAnalyticsConsent() !== true) disableGoogleAnalytics()

    const onConsentChange = (event: Event) => {
      const analyticsAllowed = (event as CustomEvent<boolean>).detail
      if (!analyticsAllowed) {
        disableGoogleAnalytics()
        lastTrackedPage.current = null
      }
      setAllowed(analyticsAllowed)
    }

    window.addEventListener('analytics-consent-change', onConsentChange)
    return () => window.removeEventListener('analytics-consent-change', onConsentChange)
  }, [])

  useEffect(() => {
    if (!allowed) return

    const pagePath = `${location.pathname}${location.search}${location.hash}`
    if (lastTrackedPage.current === pagePath) return

    lastTrackedPage.current = pagePath
    trackPageView(pagePath)
  }, [allowed, location.hash, location.pathname, location.search])

  return null
}

export default GoogleAnalytics
