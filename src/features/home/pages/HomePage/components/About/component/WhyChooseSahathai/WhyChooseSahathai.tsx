'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { getStrapiImageUrl } from '@/libs/util'
import { HomeIntro, HomeIntroImageField } from '@/types/HomeIntro'
import { MediaType } from '@/types/MediaType'

const FRAME_WIDTH = 153
const FRAME_HEIGHT = 290

// `src` is the built-in image, used while the CMS slot is empty
const portraits: { field: HomeIntroImageField; src: string; self: string }[] = [
  {
    field: 'image1',
    src: '/home/new/home-portrait-1.webp',
    self: 'self-start',
  },
  {
    field: 'image2',
    src: '/home/new/home-portrait-2.webp',
    self: 'self-end',
  },
  {
    field: 'image3',
    src: '/home/new/home-portrait-3-2x.webp',
    self: 'self-start',
  },
  {
    field: 'image4',
    src: '/home/new/home-portrait-4.webp',
    self: 'self-end',
  },
]

// Smallest size with the image's own aspect ratio that covers the frame.
// next/image picks the file by width only, so passing the frame width would
// make a landscape image too short for the frame, and blurry once cropped.
function getCoverSize({ width, height }: MediaType) {
  if (!width || !height) return { width: FRAME_WIDTH, height: FRAME_HEIGHT }

  const scale = Math.max(FRAME_WIDTH / width, FRAME_HEIGHT / height)

  return {
    width: Math.ceil(width * scale),
    height: Math.ceil(height * scale),
  }
}

interface WhyChooseSahathaiProps {
  homeIntro: HomeIntro | null
}

export const WhyChooseSahathai = ({ homeIntro }: WhyChooseSahathaiProps) => {
  const t = useTranslations('HomePage.About')

  return (
    <section className='flex justify-between flex-col lg:flex-row items-center max-w-[1040px] gap-5 mx-auto '>
      <div>
        <div className='flex gap-4 items-center '>
          <div className='w-[40px] h-[3px] bg-red-400'></div>
          <span className='text-2xl text-blue-400 font-light'>
            {homeIntro?.heading?.trim() || t('title')}
          </span>
        </div>
        <p className='!prompt border-black-6 font-light text-darkGray py-[8.5px] !leading-[29px] max-w-[247px] whitespace-pre-line'>
          {homeIntro?.content?.trim() || t('content')}
        </p>
      </div>

      <div className='flex gap-5 min-h-[340px] flex-wrap justify-center'>
        {portraits.map((portrait, index) => {
          const image = homeIntro?.[portrait.field]
          const defaultAlt = `home-portrait-${index + 1}`

          return (
            <motion.div
              key={portrait.field}
              className={portrait.self}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.3 },
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {image ? (
                <Image
                  className='w-[153px] h-[290px] object-cover rounded-[30px]'
                  src={getStrapiImageUrl(image.url)}
                  {...getCoverSize(image)}
                  alt={image.alternativeText?.trim() || defaultAlt}
                  quality={90}
                />
              ) : (
                <Image
                  className='rounded-[30px]'
                  src={portrait.src}
                  width={FRAME_WIDTH}
                  height={FRAME_HEIGHT}
                  alt={defaultAlt}
                  unoptimized
                />
              )}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
