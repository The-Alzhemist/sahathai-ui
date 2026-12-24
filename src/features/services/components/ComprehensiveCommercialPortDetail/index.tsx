import { useTranslations } from 'next-intl'

import { Link } from '@/libs/intl/navigation'
import { Menu } from '@/components/Menu'
import { ComprehensiveCommercialPortDetailProps } from './interface'
import { Card } from './Card'
import { ServiceName } from '../ServiceName'

export function ComprehensiveCommercialPortDetail({
  service,
}: ComprehensiveCommercialPortDetailProps) {
  const common = useTranslations('common')

  return (
    <main>
      <Menu />
      <section className='max-w-[1040px] w-full mx-auto pt-[130px] pb-[74px] px-3'>
        <div className='flex flex-col md:flex-row  gap-[16px] justify-between items-center '>
          <h1 className='text-xl md:text-[32px] font-[500] text-navy flex items-center'>
            <ServiceName
              name={service.name}
              logos={service.logos}
              logoHeight={29}
              logoMaxWidth={85}
            />
          </h1>
          <Link
            className='shrink-0 px-[20px] py-[10px] rounded-full button-small text-lightGray border border-black-8 hover:text-blue-300 hover:border-blue-300 transition-all'
            href='/services'
          >
            {common('back')}
          </Link>
        </div>
        {service.sections.map((section, index) => (
          <Card key={index} {...section} />
        ))}
      </section>
    </main>
  )
}
