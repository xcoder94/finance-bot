/** Horizontal swipe on the Home Income/Expense block changes the Home month. */
export const HOME_SWIPE_MIN_DX = 40
export const HOME_SWIPE_DOMINANCE = 1.5
export const HOME_SWIPE_EDGE_ZONE = 24
/** A click this soon after a swipe belongs to the swipe, not a tap. */
export const HOME_SWIPE_CLICK_GUARD_MS = 400

/** -1 previous month (swipe right), 1 next month (swipe left), null = not a swipe (yet). */
export function classifyHomeSwipe(dx: number, dy: number): -1 | 1 | null {
  const ax = Math.abs(dx)
  if (ax < HOME_SWIPE_MIN_DX || ax <= HOME_SWIPE_DOMINANCE * Math.abs(dy)) return null
  return dx < 0 ? 1 : -1
}

export function isEdgeStart(clientX: number, screenWidth: number): boolean {
  return clientX < HOME_SWIPE_EDGE_ZONE || clientX > screenWidth - HOME_SWIPE_EDGE_ZONE
}

export function shouldSuppressClick(lastSwipeAt: number | null, now: number): boolean {
  return lastSwipeAt !== null && now - lastSwipeAt < HOME_SWIPE_CLICK_GUARD_MS
}
