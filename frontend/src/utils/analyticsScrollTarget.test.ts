import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  cancelAnalyticsScrollClear,
  clearAnalyticsScroll,
  consumeAnalyticsScroll,
  requestAnalyticsScroll,
  scheduleAnalyticsScrollClear,
  trendScrollReady,
} from './analyticsScrollTarget'

describe('trendScrollReady', () => {
  it('waits for the trend data: a 150 px placeholder is not the final height', () => {
    expect(trendScrollReady(true, 'loading')).toBe(false)
    expect(trendScrollReady(false, 'success')).toBe(false)
    expect(trendScrollReady(true, 'success')).toBe(true)
    expect(trendScrollReady(true, 'error')).toBe(true)
  })
})

describe('scroll request is dropped when the Charts tab is left before it was used', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    clearAnalyticsScroll()
  })

  it('unmount clears the pending request', () => {
    requestAnalyticsScroll('trend')
    scheduleAnalyticsScrollClear()
    vi.runAllTimers()
    expect(consumeAnalyticsScroll('trend')).toBe(false)
  })

  it('an immediate remount (StrictMode) keeps it', () => {
    requestAnalyticsScroll('trend')
    scheduleAnalyticsScrollClear()
    cancelAnalyticsScrollClear()
    vi.runAllTimers()
    expect(consumeAnalyticsScroll('trend')).toBe(true)
  })
})
