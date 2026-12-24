'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

import { AboutCardProps } from './interface'
import { cn, getCoverSize, getStrapiImageUrl } from '@/libs/util'

// Largest size of the image frame: the card's max width x 70%
const FRAME_WIDTH = 310
const FRAME_HEIGHT = 217

// Enough for every built-in image to cover the frame
const BUILT_IN_IMAGE_WIDTH = 340

export function AboutCard({
  title,
  content,
  image,
  imageUrl,
  icon,
}: AboutCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const imageWidth = image
    ? getCoverSize(image, FRAME_WIDTH, FRAME_HEIGHT).width
    : BUILT_IN_IMAGE_WIDTH

  return (
    <div
      ref={ref}
      className={cn(
        'max-w-[310px] w-full transition-all opacity-0 duration-1000 rounded-[25px] shadow-3 overflow-hidden bg-white z-10',
        {
          'opacity-100': isInView,
        }
      )}
    >
      <div className='w-full relative'>
        <div className='relative pt-[70%] w-full '>
          <Image
            className='object-cover'
            src={image ? getStrapiImageUrl(image.url) : imageUrl}
            fill
            sizes={`${imageWidth}px`}
            alt={image?.alternativeText?.trim() || ''}
          />
        </div>
      </div>
      <div className='relative'>
        <div
          className="w-[60px] h-[60px]  bg-gradient-to-b from-blue-300 to-red-500 rounded-full flex justify-center items-center absolute -top-7 left-4 border-4 border-white">
            {icon}
        </div>
      </div>


      <div className="p-[40px_30px_32px] bg-w">
        <h2 className="headline-4 text-navy">{title}</h2>
        <p className='mt-[14px] text-black-6 whitespace-pre-line font-light'>{content}</p>
      </div>
    </div>
  )
}
