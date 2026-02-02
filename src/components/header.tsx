'use client'

import React from 'react'
import { CurrencySwitcher } from '@/components/currency-switcher'

export function Header() {
  return (
    <header className="bg-background border-b">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="text-base font-semibold">Объекты недвижимости</div>
        </div>
        <CurrencySwitcher />
      </div>
    </header>
  )
}
