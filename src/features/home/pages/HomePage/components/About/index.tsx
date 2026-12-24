import { useTranslations } from 'next-intl'

import { AboutCard } from '../AboutCard'
import { WhyChooseSahathai } from '@/features/home/pages/HomePage/components/About/component/WhyChooseSahathai/WhyChooseSahathai'
import { BuildingIcon } from '@/components/icons/AboutUsBuildingIcon'
import { ScaleIcon } from '@/components/icons/ScaleIcon'
import { RoadIcon } from '@/components/icons/RoadIcon'
import { ContainerIcon } from '@/components/icons/ContainerIcon'
import { WorldIcon } from '@/components/icons/WorldIcon'
import Image from 'next/image'
import React from 'react'
import { HomeIntro, HomeIntroCardNumber } from '@/types/HomeIntro'
import { MediaType } from '@/types/MediaType'
import { getStrapiImageUrl } from '@/libs/util'

// Everything can be replaced from the CMS (card1..card5); these are the built-in
// values used while a CMS field is empty
const cards: {
  number: HomeIntroCardNumber
  messageKey: string
  imageUrl: string
  icon: React.ReactNode
}[] = [
  {
    number: 1,
    messageKey: 'comprehensiveService',
    imageUrl: '/home/new/sustain-1-2x.webp',
    icon: <BuildingIcon width={'30'} height={'30'} />,
  },
  {
    number: 2,
    messageKey: 'globalTransportationNetwork',
    imageUrl: '/home/new/sustain-2-2x.webp',
    icon: <ScaleIcon className='text-white' width={'30'} height={'30'} />,
  },
  {
    number: 3,
    messageKey: 'worldClassStandards',
    imageUrl: '/home/new/sustain-3-2x.webp',
    icon: <RoadIcon width={'30'} height={'30'} />,
  },
  {
    number: 4,
    messageKey: 'convenientLocation',
    imageUrl: '/home/new/sustain-4-2x-new.webp',
    icon: <ContainerIcon width={'30'} height={'30'} />,
  },
  {
    number: 5,
    messageKey: 'coversAllNeeds',
    imageUrl: '/home/new/sustain-5-2x-new.webp',
    icon: <WorldIcon width={'34'} height={'34'} />,
  },
]

// PNG or WebP; the CMS blocks SVG uploads because an SVG can contain scripts.
// Keep this an image tag and never inline the file: browsers do not run scripts
// inside an image, so an SVG that gets through anyway stays harmless.
function CmsIcon({ icon }: { icon: MediaType }) {
  return (
    <Image
      className='w-[30px] h-[30px] object-contain'
      src={getStrapiImageUrl(icon.url)}
      width={30}
      height={30}
      alt=''
      unoptimized
    />
  )
}

interface AboutProps {
  homeIntro: HomeIntro | null
}

export function About({ homeIntro }: AboutProps) {
  const t = useTranslations('HomePage.About')
  const tBanner = useTranslations('HomePage.Banner')

  return (
    <section className='relative w-full'>
      <div className='absolute inset-0 bg-white to-transparent'></div>

      <div className='relative pt-[100px]'>
        <section className='max-w-[1040px] mx-auto flex  flex-col md:flex-row items-center gap-x-2 mb-10'>
          <div className='text-[48px] font-medium'>
            <span className='text-blue-300'>
              {homeIntro?.title?.trim() || tBanner('title')}
            </span>
          </div>
          <div className='text-[32px] font-light text-red-400'>
            {homeIntro?.subTitle?.trim() || tBanner('subTitle')}
          </div>
        </section>
        <WhyChooseSahathai homeIntro={homeIntro} />
        <div
          className='relative flex justify-center mt-[72px] w-full  z-10 py-[90px] bg-no-repeat bg-cover'
          style={{}}
        >
          <Image
            src='/home/new/container-image.webp'
            alt='Sustainability Background'
            fill
            className='absolute inset-0 z-0 object-cover object-center opacity-100'
            priority
          />
          <div className='max-w-[1040px] flex flex-wrap gap-x-[25px] gap-y-[45px] justify-center'>
            {cards.map(({ number, messageKey, imageUrl, icon }) => {
              const cmsIcon = homeIntro?.[`card${number}Icon`]

              return (
                <AboutCard
                  key={number}
                  title={
                    homeIntro?.[`card${number}Title`]?.trim() ||
                    t(`${messageKey}.title`)
                  }
                  content={
                    homeIntro?.[`card${number}Content`]?.trim() ||
                    t(`${messageKey}.content`)
                  }
                  image={homeIntro?.[`card${number}Image`]}
                  imageUrl={imageUrl}
                  icon={cmsIcon ? <CmsIcon icon={cmsIcon} /> : icon}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
