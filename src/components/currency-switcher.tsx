'use client'

import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CURRENCIES, CurrencyCode } from '@/lib/currency'
import { useCurrency } from '@/components/currency-provider'

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency()

  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground text-sm">Валюта</span>
      <Select value={currency} onValueChange={(v: CurrencyCode) => setCurrency(v)}>
        <SelectTrigger className="h-9 w-[110px]">
          <SelectValue placeholder="Выбор" />
        </SelectTrigger>
        <SelectContent>
          {CURRENCIES.map((c) => (
            <SelectItem key={c} value={c}>
              {c}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
