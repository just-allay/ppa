import { DEFAULT_CURRENCY, isCurrencyCode, type CurrencyCode } from '@/lib/currency'

export const CURRENCY_COOKIE_NAME = 'currency'

export function readCurrencyCookie(rawValue: string | undefined): CurrencyCode {
  if (!rawValue) return DEFAULT_CURRENCY
  return isCurrencyCode(rawValue) ? rawValue : DEFAULT_CURRENCY
}
