import { formatCurrency } from './formatCurrency'

/** Small line under the Home hero: «+ $120» for a positive balance, «− $50» for a negative one. */
export function formatUsdLine(usd: number): string {
  return usd < 0 ? `− ${formatCurrency(Math.abs(usd), 'USD')}` : `+ ${formatCurrency(usd, 'USD')}`
}
