'use server'

import { cookies } from 'next/headers'
import { isCurrencyCode, type CurrencyCode } from '@/lib/currency'
import { CURRENCY_COOKIE_NAME } from '@/lib/currency-cookie'

export async function setCurrency(nextCurrency: CurrencyCode) {
  if (!isCurrencyCode(nextCurrency)) return

  const cookieStore = await cookies()
  cookieStore.set(CURRENCY_COOKIE_NAME, nextCurrency, {
    path: '/',
    httpOnly: false,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365, // 1 year
  })
}
