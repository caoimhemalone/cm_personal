type GoogleTag = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>
    gtag?: GoogleTag
    keyvahConsentDefaultsSet?: boolean
  }
}

const GTM_CONTAINER_ID = 'GTM-M2PJSV4R'

function prepareDataLayer() {
  window.dataLayer = window.dataLayer ?? []
  window.gtag = window.gtag ?? ((...args) => window.dataLayer?.push(args))
}

function updateConsent(analytics: boolean) {
  prepareDataLayer()
  if (!window.keyvahConsentDefaultsSet) {
    window.gtag?.('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    window.keyvahConsentDefaultsSet = true
  }
  window.gtag?.('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
}

function removeAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.trim().split('=')[0])
    .filter((name) => /^(_ga($|_)|_gid$|_gat($|_)|_gac_)/.test(name))

  const host = window.location.hostname
  const rootDomain = host.split('.').slice(-2).join('.')
  const domains = new Set([host, `.${host}`, rootDomain, `.${rootDomain}`])

  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}; SameSite=Lax`
    }
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
  }
}

export function disableGoogleAnalytics() {
  updateConsent(false)
  removeAnalyticsCookies()
}

export function trackPageView(pagePath: string) {
  updateConsent(true)

  if (!document.getElementById('google-tag-manager')) {
    window.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.async = true
    script.id = 'google-tag-manager'
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`
    document.head.appendChild(script)
  }

  window.dataLayer?.push({
    event: 'portfolio_page_view',
    page_path: pagePath,
    page_location: window.location.origin + pagePath,
    page_title: document.title,
  })
}
