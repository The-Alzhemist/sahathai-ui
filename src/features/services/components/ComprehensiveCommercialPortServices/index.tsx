import { useTranslations } from 'next-intl'
import Image from 'next/image'

import { Animation } from '@/components/Animation'
import { ServiceListItem } from '@/types/ServiceListItem'
import { ServicesHeading } from '@/types/ServicesHeading'
import { ComprehensiveCommercialPortCard } from '../ComprehensiveCommercialPortCard'

interface ComprehensiveCommercialPortServicesProps {
  servicesHeading: ServicesHeading | null
  services: ServiceListItem[]
}

export function ComprehensiveCommercialPortServices({
  servicesHeading,
  services,
}: ComprehensiveCommercialPortServicesProps) {
  const t = useTranslations('ServicesPage.ComprehensiveCommercialPortServices')

  return (
    <section className='relative py-[50px] mt-[-40px]'>
      <div className='absolute inset-x-0 bottom-0 h-[420px] md:h-full -z-10 pointer-events-none overflow-hidden'>
        <Image
          src='/services/new/services-bg.webp'
          alt='license background'
          fill
          className='object-cover '
          priority
        />
      </div>

      <Animation className='max-w-[1100px] w-full mt-[90px] mx-auto px-5'>
        <h1 className='headline-2 text-navy text-[40px] font-[500] leading-[60.48px] text-center'>
          {servicesHeading?.title?.trim() || t('title')}
        </h1>
        <p className='mt-[15px] body-1 text-center text-black-6 whitespace-pre-line'>
          {servicesHeading?.description?.trim() || t('content')}
        </p>

        <section className='flex justify-center flex-wrap mt-[80px]  gap-6 mb-[200px]'>
          {services.map(service => (
            <ComprehensiveCommercialPortCard
              key={service.slug}
              service={service}
            />
          ))}
        </section>
      </Animation>
    </section>
  )
}
