'use client'

import { ErrorState } from '@/components/ErrorState'
import { Menu } from '@/components/Menu'

export default function Error() {
  return (
    <main>
      <Menu />
      <ErrorState />
    </main>
  )
}
