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
