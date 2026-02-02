export const CURRENCIES = ['THB', 'USD', 'EUR', 'RUB'] as const
export type CurrencyCode = (typeof CURRENCIES)[number]

export const DEFAULT_CURRENCY: CurrencyCode = 'THB'

export const EXCHANGE_RATES: Record<CurrencyCode, number> = {
  THB: 1,
  USD: 0.0286,
  EUR: 0.0263,
  RUB: 2.57,
}

export function isCurrencyCode(value: string): value is CurrencyCode {
  return (CURRENCIES as readonly string[]).includes(value)
}

export function convertFromTHB(amountTHB: number, currency: CurrencyCode): number {
  return amountTHB * EXCHANGE_RATES[currency]
}

export function getFractionDigits(currency: CurrencyCode): number {
  if (currency === 'USD' || currency === 'EUR') return 2
  return 0
}

export function formatMoney(amountTHB: number, currency: CurrencyCode): string {
  const value = convertFromTHB(amountTHB, currency)
  const fractionDigits = getFractionDigits(currency)

  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency,
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: fractionDigits,
  }).format(value)
}
