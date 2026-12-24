import Image from 'next/image'

import { HighlightCardProps } from './interface'

export function HighlightCard({
  title,
  description,
  imageUrl,
}: HighlightCardProps) {
  return (
    <div className='max-w-[266px] w-full p-[24px] rounded-[8px] shadow-5 bg-white'>
      <Image
        className='mx-auto w-[70px] h-[70px] object-contain'
        src={imageUrl}
        width={70}
        height={70}
        alt=''
      />
      <h3 className='mt-[28px] text-center headline-4 text-navy !font-[500]'>
        {title}
      </h3>
      <p className='mt-[15px] body-2 text-black-6 whitespace-pre-line'>{description}</p>
    </div>
  )
}
