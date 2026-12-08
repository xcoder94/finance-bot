/** One-shot «scroll to this block» request for the Analytics Charts tab (set by Home, consumed once). */
export type AnalyticsScrollTarget = 'trend'

let pending: AnalyticsScrollTarget | null = null

export function requestAnalyticsScroll(target: AnalyticsScrollTarget): void {
  pending = target
}

export function peekAnalyticsScroll(): AnalyticsScrollTarget | null {
  return pending
}

export function consumeAnalyticsScroll(target: AnalyticsScrollTarget): boolean {
  if (pending !== target) return false
  pending = null
  return true
}

export function clearAnalyticsScroll(): void {
  pending = null
}

/** The trend block has its final height only after its data is in (or failed); scroll then, not earlier. */
export function trendScrollReady(trendMounted: boolean, trendStatus: string): boolean {
  return trendMounted && trendStatus !== 'loading'
}

let clearTimer: ReturnType<typeof setTimeout> | null = null

/** Charts tab unmounted: drop an unused request (deferred so a StrictMode remount can cancel it). */
export function scheduleAnalyticsScrollClear(): void {
  cancelAnalyticsScrollClear()
  clearTimer = setTimeout(() => {
    clearTimer = null
    pending = null
  }, 0)
}

export function cancelAnalyticsScrollClear(): void {
  if (clearTimer !== null) {
    clearTimeout(clearTimer)
    clearTimer = null
  }
}
