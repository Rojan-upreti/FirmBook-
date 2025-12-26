// Analytics utility for tracking conversions, scroll depth, and user interactions

export interface AnalyticsEvent {
  event: string
  properties?: Record<string, any>
}

// Track custom events
export function trackEvent(event: string, properties?: Record<string, any>) {
  if (typeof window !== 'undefined') {
    // Google Analytics 4
    if (window.gtag) {
      window.gtag('event', event, properties)
    }
    
    // Segment or other analytics
    if (window.analytics) {
      window.analytics.track(event, properties)
    }
    
    // Console log for development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', event, properties)
    }
  }
}

// Track scroll depth
export function trackScrollDepth() {
  if (typeof window === 'undefined') return

  const thresholds = [25, 50, 75, 100]
  const tracked: number[] = []

  const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const scrollPercent = Math.round((scrollTop / docHeight) * 100)

    thresholds.forEach((threshold) => {
      if (scrollPercent >= threshold && !tracked.includes(threshold)) {
        tracked.push(threshold)
        trackEvent('scroll_depth', {
          depth: threshold,
          percent: scrollPercent,
        })
      }
    })
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
}

// Track CTA clicks
export function trackCTAClick(ctaName: string, location: string) {
  trackEvent('cta_click', {
    cta_name: ctaName,
    location: location,
  })
}

// Track form submissions
export function trackFormSubmission(formName: string, success: boolean) {
  trackEvent('form_submission', {
    form_name: formName,
    success: success,
  })
}

// Track time on page
export function trackTimeOnPage() {
  if (typeof window === 'undefined') return

  const startTime = Date.now()

  const handleUnload = () => {
    const timeOnPage = Math.round((Date.now() - startTime) / 1000)
    trackEvent('time_on_page', {
      seconds: timeOnPage,
    })
  }

  window.addEventListener('beforeunload', handleUnload)
}

// Initialize analytics
export function initAnalytics() {
  if (typeof window !== 'undefined') {
    trackScrollDepth()
    trackTimeOnPage()
  }
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    gtag?: (...args: any[]) => void
    analytics?: {
      track: (event: string, properties?: Record<string, any>) => void
    }
  }
}

