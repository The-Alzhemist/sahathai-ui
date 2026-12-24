import Image from 'next/image'

import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon'
import { Link } from '@/libs/intl/navigation'
import { getCoverSize } from '@/libs/util'
import { ServiceName } from '../ServiceName'
import { ComprehensiveCommercialPortCardProps } from './interface'
import { useTranslations } from 'next-intl'

export function ComprehensiveCommercialPortCard({
  service,
}: ComprehensiveCommercialPortCardProps) {
  const t = useTranslations('common')
  const { name, slug, logos, cardImage, cardText } = service

  return (
    <div className='flex flex-col w-[330px] rounded-[10px] overflow-hidden shadow-8 bg-white'>
      <div className='w-full'>
        <div className='relative pt-[63.64%] w-full'>
          {cardImage && (
            <Image
              src={cardImage.url}
              fill
              sizes={`${getCoverSize(cardImage, 330, 210).width}px`}
              alt={cardImage.alt}
              className='object-cover'
            />
          )}
        </div>
      </div>
      <div className='flex-1 flex flex-col items-start py-[22px] px-[30px] min-h-[240px]'>
        <h3 className='text-navy headline-6 !leading-[20px] w-full flex flex-wrap items-center !text-sm'>
          <ServiceName
            name={name}
            logos={logos}
            logoHeight={19}
            logoMaxWidth={55}
          />
        </h3>
        <p className='mt-[16px] mb-[16px] line-clamp-4 body-2 text-black-6 !text-sm'>
          {cardText}
        </p>
        <Link
          className='mt-auto flex gap-[10px] items-center text-primary w-fit transition-all hover:scale-125'
          href={`/services/${slug}`}
        >
          <div className='rounded-full bg-primary'>
            <ArrowRightIcon
              className='m-[10px] text-white'
              width='20'
              height='20'
            />
          </div>
          {t('readMore')}
        </Link>
      </div>
    </div>
  )
}
