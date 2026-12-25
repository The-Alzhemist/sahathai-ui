import type { ReactNode } from 'react'

export interface EmptyStateProps {
  icon: ReactNode
  // Small symbol in the corner of the icon, a magnifier by default
  badge?: ReactNode
  title: string
  // Use h1 when the message is the whole page
  titleAs?: 'h1' | 'h3'
  description: string
  action: { label: string } & ({ href: string } | { onClick: () => void })
  // Secondary link, below the action
  children?: ReactNode
}
