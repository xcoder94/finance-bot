import { afterEach, describe, expect, it } from 'vitest'

import { useAnalyticsShellStore } from '../store/analyticsShellStore'
import { consumeAnalyticsScroll, clearAnalyticsScroll } from './analyticsScrollTarget'
import { forgetHomeMonth, peekHomeMonth } from './homeMonthMemory'
import { openTrendFromHome, trendShellFor } from './historyEntry'

afterEach(() => {
  clearAnalyticsScroll()
  forgetHomeMonth()
  useAnalyticsShellStore.setState({ shell: null })
})

describe('openTrendFromHome', () => {
  it('shows Charts on the Home month, remembers it, asks one scroll to the trend and navigates', () => {
    const calls: Array<[string, unknown]> = []
    openTrendFromHome({ year: 2026, month: 11 }, (path, opts) => calls.push([path, opts]))
    const shell = useAnalyticsShellStore.getState().shell
    expect(shell).toMatchObject({
      activeTab: 'charts',
      periodTab: 'month',
      selectedMonth: { year: 2026, month: 11 },
      drillParent: null,
      historyCategoryFilter: null,
    })
    expect(peekHomeMonth()).toEqual({ year: 2026, month: 11 })
    expect(calls).toEqual([['/analytics', { state: { from: 'home' } }]])
    expect(consumeAnalyticsScroll('trend')).toBe(true)
    expect(consumeAnalyticsScroll('trend')).toBe(false)
  })

  it('resets a History drill state of the previous shell', () => {
    const next = trendShellFor(
      {
        activeTab: 'history',
        periodTab: 'week',
        selectedMonth: { year: 2026, month: 1 },
        rangeFrom: '',
        rangeTo: '',
        rangeFromTouched: false,
        rangeToTouched: false,
        currency: 'UZS',
        drillParent: { id: 'c', name: 'Food' },
        historyCategoryFilter: null,
      } as never,
      { year: 2026, month: 12 },
    )
    expect(next.activeTab).toBe('charts')
    expect(next.periodTab).toBe('month')
    expect(next.drillParent).toBeNull()
  })
})
