import { useTranslations } from 'next-intl'

import { Animation } from '@/components/Animation'
import { OurSubsidiariesCard } from '../OurSubsidiariesCard'
import { getStrapiImageUrl } from '@/libs/util'
import { HomeSubsidiary } from '@/types/HomeSubsidiary'

// Shown only while the CMS list is empty; the two lists are never mixed
const builtInLogos = [
  { imageUrl: '/home/bts.png', alt: '' },
  { imageUrl: '/home/bcds.png', alt: '' },
  { imageUrl: '/home/bbt.png', alt: '' },
  { imageUrl: '/home/bbs.png', alt: '' },
  { imageUrl: '/home/blp.png', alt: '' },
]

interface OurSubsidiariesProps {
  homeSubsidiary: HomeSubsidiary | null
}

export function OurSubsidiaries({ homeSubsidiary }: OurSubsidiariesProps) {
  const t = useTranslations('HomePage.OurSubsidiaries')
  const logos = homeSubsidiary?.logos?.length
    ? homeSubsidiary.logos.map(logo => ({
        imageUrl: getStrapiImageUrl(logo.url),
        alt: logo.alternativeText?.trim() || '',
      }))
    : builtInLogos

  return (
    <section className=' bg-[url("/background.webp")] bg-cover bg-center'>
      <section className='bg-modellBgDark/60 text-white pt-[66px] pb-[94px]'>
        <h2 className='headline-2 text-center !font-[600]'>
          {homeSubsidiary?.title?.trim() || t('title')}
        </h2>
        <p className='body-2 mt-[10px] text-center !font-[700] whitespace-pre-line'>
          {homeSubsidiary?.description?.trim() || t('description')}
        </p>
        <Animation className='max-w-[1040px] mx-auto flex flex-wrap justify-center gap-[15px] mt-[40px]'>
          {logos.map((logo, index) => (
            <OurSubsidiariesCard key={index} {...logo} />
          ))}
        </Animation>
      </section>
    </section>
  )
}
