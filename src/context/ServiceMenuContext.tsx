'use client'

import { createContext, useContext } from 'react'

import { ServiceMenuItem } from '@/types/ServiceListItem'

const ServiceMenuContext = createContext<ServiceMenuItem[]>([])

// The menu is a client component on every page, so the locale layout loads the
// services on the server and hands them over here
export function ServiceMenuProvider({
  services,
  children,
}: {
  services: ServiceMenuItem[]
  children: React.ReactNode
}) {
  return (
    <ServiceMenuContext.Provider value={services}>
      {children}
    </ServiceMenuContext.Provider>
  )
}

export const useServiceMenu = () => useContext(ServiceMenuContext)
