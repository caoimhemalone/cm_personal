const CONSENT_STORAGE_KEY = 'keyvah-analytics-consent-v1'
const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000

type StoredConsent = {
  analytics: boolean
  savedAt: number
}

export function getAnalyticsConsent(): boolean | null {
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!stored) return null

    const consent = JSON.parse(stored) as StoredConsent
    if (
      typeof consent.analytics !== 'boolean' ||
      typeof consent.savedAt !== 'number' ||
      Date.now() - consent.savedAt > CONSENT_MAX_AGE_MS
    ) {
      localStorage.removeItem(CONSENT_STORAGE_KEY)
      return null
    }

    return consent.analytics
  } catch {
    return null
  }
}

export function saveAnalyticsConsent(analytics: boolean) {
  try {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ analytics, savedAt: Date.now() } satisfies StoredConsent),
    )
  } catch {
    // Keep the choice for this page view even if browser storage is unavailable.
  }

  window.dispatchEvent(
    new CustomEvent<boolean>('analytics-consent-change', { detail: analytics }),
  )
}
