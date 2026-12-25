'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { getStrapiImageUrl } from '@/libs/util'
import { BannerPopupProps } from '@/components/BannerPopup/component/interface'

const POPUP_WIDTH = 600

export default function BannerPopupContent({ data }: BannerPopupProps) {
  const [open, setOpen] = useState(true)

  const handleClose = () => {
    setOpen(false)
  }

  if (!open || !data || !data.isActive || !data.image) {
    return null
  }

  const { width, height } = data.image
  const aspectRatio = width && height ? width / height : 1

  return (
    <section className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4'>
      {/* Explicit width: with w-auto the size would follow the screen's pixel
          density. The 80vh term keeps the whole image visible on short screens. */}
      <div
        className='relative max-w-full'
        style={{ width: `min(${POPUP_WIDTH}px, ${80 * aspectRatio}vh)` }}
      >
        <Image
          src={getStrapiImageUrl(data.image.url)}
          alt={data.image.alternativeText || 'Banner Popup'}
          width={POPUP_WIDTH}
          height={Math.round(POPUP_WIDTH / aspectRatio)}
          className='block w-full h-auto rounded-lg shadow-2xl'
        />

        <div
          onClick={handleClose}
          className='absolute top-3 right-3 z-10
                 flex items-center justify-center
                 w-8 h-8 rounded-full
                 bg-black/60 hover:bg-black/80 text-white
                 cursor-pointer transition-all shadow-md'
        >
          <span className='text-xl leading-none'>✕</span>
        </div>
      </div>
    </section>
  )
}
