'use client'

import { Menu } from '@/components/Menu'
import { ComprehensiveCommercialPortServices } from '../../components/ComprehensiveCommercialPortServices'

import { InventoryManagementServices } from '../../components/InventoryManagementServices'
import ContactUs from '@/components/ContactUs/ContactUs'

import SwiperVertical from '@/components/Header/components/SwiperVertical'
import { AnimatePresence } from 'framer-motion'
import { Animation } from '@/components/Animation'
import { useNavigationTick } from '@/context/NavigationTickContext'
import { ContactFormInfo } from '@/types/ContactFormInfo'
import { ServiceListItem } from '@/types/ServiceListItem'
import { ServicesHeading } from '@/types/ServicesHeading'

export interface ServicesPageProps {
  contactFormInfo: ContactFormInfo | null
  servicesHeading: ServicesHeading | null
  services: ServiceListItem[]
}

export function ServicesPage({
  contactFormInfo,
  servicesHeading,
  services,
}: ServicesPageProps) {
  const { tick } = useNavigationTick()

  return (
    <main>
      <AnimatePresence mode='wait'>
        <Animation key={tick}>
          <Menu />

          <SwiperVertical />
          <ComprehensiveCommercialPortServices
            servicesHeading={servicesHeading}
            services={services}
          />
          <InventoryManagementServices servicesHeading={servicesHeading} />
          <ContactUs
            className='pt-[80px] pb-[114px]'
            contactFormInfo={contactFormInfo}
          />
          {/* <CookieConsentFloatingBar /> */}
        </Animation>
      </AnimatePresence>
    </main>
  )
}
