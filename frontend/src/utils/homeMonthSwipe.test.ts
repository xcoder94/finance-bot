import { describe, expect, it } from 'vitest'

import {
  classifyHomeSwipe,
  isEdgeStart,
  HOME_SWIPE_EDGE_ZONE,
  HOME_SWIPE_MIN_DX,
  shouldSuppressClick,
} from './homeMonthSwipe'

describe('home month swipe', () => {
  it('left swipe is next month, right swipe is previous month', () => {
    expect(classifyHomeSwipe(-60, 5)).toBe(1)
    expect(classifyHomeSwipe(60, -5)).toBe(-1)
  })

  it('needs at least 40 px', () => {
    expect(HOME_SWIPE_MIN_DX).toBe(40)
    expect(classifyHomeSwipe(-39, 0)).toBeNull()
    expect(classifyHomeSwipe(-40, 0)).toBe(1)
  })

  it('needs |dx| > 1.5 * |dy| (vertical scroll stays native)', () => {
    expect(classifyHomeSwipe(-60, 40)).toBeNull()
    expect(classifyHomeSwipe(-60, 40.1)).toBeNull()
    expect(classifyHomeSwipe(-61, 40)).toBe(1)
    expect(classifyHomeSwipe(0, 80)).toBeNull()
  })

  it('ignores starts within 24 px of either screen edge', () => {
    expect(HOME_SWIPE_EDGE_ZONE).toBe(24)
    expect(isEdgeStart(10, 360)).toBe(true)
    expect(isEdgeStart(23, 360)).toBe(true)
    expect(isEdgeStart(24, 360)).toBe(false)
    expect(isEdgeStart(336, 360)).toBe(false)
    expect(isEdgeStart(337, 360)).toBe(true)
  })

  it('suppresses the click right after a swipe only', () => {
    expect(shouldSuppressClick(1000, 1100)).toBe(true)
    expect(shouldSuppressClick(null, 1100)).toBe(false)
    expect(shouldSuppressClick(1000, 2000)).toBe(false)
  })
})
