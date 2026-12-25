import type { ReactNode } from 'react'

export interface EmptyStateProps {
  icon: ReactNode
  title: string
  // Use h1 when the message is the whole page
  titleAs?: 'h1' | 'h3'
  description: string
  action: { href: string; label: string }
}
