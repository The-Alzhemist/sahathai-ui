import { useTranslations } from 'next-intl'

import { Animation } from '@/components/Animation'
import { Background } from '@/components/Background'
import { ServicesHeading } from '@/types/ServicesHeading'

interface InventoryManagementServicesProps {
  servicesHeading: ServicesHeading | null
}

export function InventoryManagementServices({
  servicesHeading,
}: InventoryManagementServicesProps) {
  const t = useTranslations('ServicesPage.InventoryManagementServices')

  return (
    <Background>
      <section className='bg-modellBgDark/60 text-white pt-[100px] pb-[140px] px-5'>
        <Animation className='max-w-[1040px] mx-auto'>
          <h2 className='headline-2 font-[500] text-[40px] leading-[60.48px] text-white text-center'>
            {servicesHeading?.warehouseTitle?.trim() || t('title')}
          </h2>
          <p className='mt-[20px] body-1 text-white-1 text-center whitespace-pre-line'>
            {servicesHeading?.warehouseDescription?.trim() || t('content')}
          </p>
        </Animation>
      </section>
    </Background>
  )
}
